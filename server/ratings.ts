import type { Redis } from "@upstash/redis";
import { COMICS } from "../src/data/comics.ts";
import type { Rating, Vote } from "../src/types/types.ts";

//CONSTANTS

const ratingsKey = (comic: string) => `${RATINGS_KEY_PREFIX}${comic}`;

//HELPERS

function summarize(scores: unknown[], mine: unknown): Rating {
  const total = scores.reduce<number>((sum, score) => sum + Number(score), 0);
  return {
    average: scores.length ? total / scores.length : null,
    count: scores.length,
    mine: mine === null || mine === undefined ? null : Number(mine),
  };
}

//API

export const isComic = (id: unknown): id is string => COMICS.some((comic) => comic.id === id);

export const RATINGS_KEY_PREFIX = "jsa:ratings:";

export async function readRating(db: Redis, comic: string, member: string): Promise<Rating> {
  const [scores, mine] = await Promise.all([
    db.hvals(ratingsKey(comic)),
    member ? db.hget(ratingsKey(comic), member) : null,
  ]);
  return summarize(scores, mine);
}

export async function readRatings(db: Redis, member: string): Promise<Record<string, Rating>> {
  if (!COMICS.length) return {};
  const pipeline = db.pipeline();
  for (const { id } of COMICS) {
    pipeline.hvals(ratingsKey(id));
    if (member) pipeline.hget(ratingsKey(id), member);
  }
  const results = await pipeline.exec<unknown[]>();
  const perComic = member ? 2 : 1;
  return Object.fromEntries(
    COMICS.map(({ id }, i) => [
      id,
      summarize(
        results[i * perComic] as unknown[],
        member ? results[i * perComic + 1] : null,
      ),
    ]),
  );
}

export async function readVotes(db: Redis, comic: string): Promise<Vote[]> {
  const scores = await db.hgetall(ratingsKey(comic));
  return Object.entries(scores ?? {})
    .map(([member, score]) => ({ member, score: Number(score) }))
    .sort((a, b) => b.score - a.score || a.member.localeCompare(b.member));
}

export async function saveRating(db: Redis, comic: string, member: string, score: number) {
  await db.hset(ratingsKey(comic), { [member]: score });
  return readRating(db, comic, member);
}
