import type express from "express";
import { Redis } from "@upstash/redis";

let redis: Redis | null | undefined;

export function getRedis(): Redis | null {
  if (redis === undefined) {
    const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
    redis = url && token ? new Redis({ url, token }) : null;
  }
  return redis;
}

export const clientIp = (req: express.Request) => {
  return String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress ?? "unknown")
    .split(",")[0]!
    .trim();
};
