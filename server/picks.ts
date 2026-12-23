import type { Redis } from "@upstash/redis";
import { isComic } from "./ratings.ts";
import type { Weeks } from "../src/types/types.ts";

const PICKS_KEY = "jsa:picks";

const readWeeks = async (db: Redis): Promise<Weeks> => (await db.hgetall<Weeks>(PICKS_KEY)) ?? {};

export async function readCurrentPicks(db: Redis, week: string): Promise<string[]> {
  const weeks = await readWeeks(db);
  const latest = Object.keys(weeks).filter((saved) => saved <= week).sort().at(-1);
  return latest ? weeks[latest]!.filter(isComic) : [];
}

export async function readScheduledPicks(db: Redis, week: string): Promise<Weeks> {
  const weeks = await readWeeks(db);
  return Object.fromEntries(Object.entries(weeks).filter(([saved]) => saved >= week));
}

export async function savePicks(db: Redis, week: string, comics: string[]) {
  if (comics.length) await db.hset(PICKS_KEY, { [week]: [...new Set(comics)] });
  else await db.hdel(PICKS_KEY, week);
}
