import { createHash, timingSafeEqual } from "node:crypto";
import type { Redis } from "@upstash/redis";

//CONSTANTS

const ATTEMPT_LIMIT = 10;

const ATTEMPT_WINDOW_S = 600;

const INCR_WITH_TTL = `
local hits = redis.call('incr', KEYS[1])
if hits == 1 then redis.call('expire', KEYS[1], ARGV[1]) end
return hits`;

const REFUND = `
if redis.call('exists', KEYS[1]) == 1 then return redis.call('decr', KEYS[1]) end
return 0`;

//HELPERS

const digest = (value: string) => createHash("sha256").update(value).digest();

//API

export const RETRY_AFTER_S = ATTEMPT_WINDOW_S;

export type CodeCheck = "ok" | "wrong" | "limited";

export async function checkCode(
  db: Redis,
  ip: string,
  expected: string,
  given: string,
): Promise<CodeCheck> {
  const key = `jsa:code-attempts:${ip}`;
  const attempts = await db.eval<[number], number>(INCR_WITH_TTL, [key], [ATTEMPT_WINDOW_S]);
  if (attempts > ATTEMPT_LIMIT) return "limited";
  if (!timingSafeEqual(digest(given.trim()), digest(expected))) return "wrong";
  await db.eval(REFUND, [key], []);
  return "ok";
}
