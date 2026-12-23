import express from "express";
import { checkCode, RETRY_AFTER_S } from "../server/club-code.ts";
import { readCurrentPicks, readScheduledPicks, savePicks } from "../server/picks.ts";
import { isComic, readRatings, readVotes, saveRating } from "../server/ratings.ts";
import { clientIp, getRedis } from "../server/shared.ts";
import { CLUB_CODE_MAX_LENGTH } from "../src/constants.ts";
import { canViewVotes, isScore, memberKey } from "../src/utils/rating-rules.ts";
import { isWeek, weekOf } from "../src/utils/week.ts";

//CONSTANTS

const HTTP_CODES = {
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  TOO_MANY_REQUESTS: 429,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

const JSON_SIZE_LIMIT = '1kb';
const PICKS_SIZE_LIMIT = '16kb';

//HELPERS

async function requireClubCode(
  req: express.Request, 
  res: express.Response
) {
  
  const db = getRedis();
  const expected = process.env.CLUB_CODE?.trim();
  if (!db || !expected) {
    res.sendStatus(HTTP_CODES.SERVICE_UNAVAILABLE);
    return null;
  }

  const code = req.body?.code;
  if (typeof code !== "string" || !code || code.length > CLUB_CODE_MAX_LENGTH) {
    res.sendStatus(HTTP_CODES.BAD_REQUEST);
    return null;
  }

  const check = await checkCode(db, clientIp(req), expected, code);
  if (check === "limited") {
    res.set("Retry-After", String(RETRY_AFTER_S)).sendStatus(HTTP_CODES.TOO_MANY_REQUESTS);
    return null;
  }

  if (check === "wrong") {
    res.sendStatus(HTTP_CODES.UNAUTHORIZED);
    return null;
  }

  return db;

}

//APP

function createApp(){

  const app = express();

  //MIDDLEWARES

  const body = express.json({ limit: JSON_SIZE_LIMIT });
  const picksBody = express.json({ limit: PICKS_SIZE_LIMIT });

  app.use("/api", (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });

  //ENDPOINTS

  app.get("/api/ratings", async (req, res) => {
    const db = getRedis();
    if (!db) {
      res.sendStatus(HTTP_CODES.SERVICE_UNAVAILABLE);
      return;
    }
    try {
      res.json({ ratings: await readRatings(db, memberKey(req.query.name)) });
    } catch (error) {
      console.error("Could not read ratings:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }
  });

  app.post("/api/ratings", body, async (req, res) => {

    const member = memberKey(req.body?.name);
    const comic = req.body?.comic;
    const score = req.body?.score;
    if (!member || !isComic(comic) || !isScore(score)) {
      res.sendStatus(HTTP_CODES.BAD_REQUEST);
      return;
    }

    try {
      const db = await requireClubCode(req, res);
      if (!db) return;
      res.json({ rating: await saveRating(db, comic, member, score) });
    } catch (error) {
      console.error("Could not save a rating:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }

  });

  app.post("/api/votes", body, async (req, res) => {
    
    const comic = req.body?.comic;
    if (!isComic(comic)) {
      res.sendStatus(HTTP_CODES.BAD_REQUEST);
      return;
    }

    if (!canViewVotes(req.body?.name)) {
      res.sendStatus(HTTP_CODES.FORBIDDEN);
      return;
    }

    try {
      const db = await requireClubCode(req, res);
      if (!db) return;
      res.json({ votes: await readVotes(db, comic) });
    } catch (error) {
      console.error("Could not read the votes:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }

  });

  app.get("/api/picks", async (_req, res) => {
    const db = getRedis();
    if (!db) {
      res.sendStatus(HTTP_CODES.SERVICE_UNAVAILABLE);
      return;
    }
    try {
      res.json({ comics: await readCurrentPicks(db, weekOf(new Date())) });
    } catch (error) {
      console.error("Could not read the picks:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }
  });

  app.post("/api/picks/scheduled", body, async (req, res) => {

    if (!canViewVotes(req.body?.name)) {
      res.sendStatus(HTTP_CODES.FORBIDDEN);
      return;
    }

    try {
      const db = await requireClubCode(req, res);
      if (!db) return;
      const week = weekOf(new Date());
      res.json({ week, weeks: await readScheduledPicks(db, week) });
    } catch (error) {
      console.error("Could not read the scheduled picks:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }

  });

  app.post("/api/picks", picksBody, async (req, res) => {

    const week = req.body?.week;
    const comics = req.body?.comics;
    const current = weekOf(new Date());
    if (!isWeek(week) || week < current || !Array.isArray(comics) || !comics.every(isComic)) {
      res.sendStatus(HTTP_CODES.BAD_REQUEST);
      return;
    }

    if (!canViewVotes(req.body?.name)) {
      res.sendStatus(HTTP_CODES.FORBIDDEN);
      return;
    }

    try {
      const db = await requireClubCode(req, res);
      if (!db) return;
      await savePicks(db, week, comics);
      res.json({ comics: await readCurrentPicks(db, current) });
    } catch (error) {
      console.error("Could not save the picks:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }

  });

  app.post("/api/club", body, async (req, res) => {
    
    try {
      if (await requireClubCode(req, res)) res.sendStatus(HTTP_CODES.NO_CONTENT);
    } catch (error) {
      console.error("Could not check the club code:", error);
      res.sendStatus(HTTP_CODES.BAD_GATEWAY);
    }

  });

  return app

}

export default createApp()