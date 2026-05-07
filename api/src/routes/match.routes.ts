import { Hono } from "hono";
import { AppDataSource } from "../config/database";
import { Match } from "../entities/Match";
import { resolveBet } from "../services/bet-resolution.service";

const matchRoutes = new Hono();

const matchRepo = AppDataSource.getRepository(Match);

// ======================
// GET ALL MATCHES
// ======================
matchRoutes.get("/", async (c) => {
  const matches = await matchRepo.find();
  return c.json(matches);
});

// ======================
// GET ONE MATCH
// ======================
matchRoutes.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));

  const match = await matchRepo.findOneBy({ id });

  if (!match) {
    return c.json({ error: "Match not found" }, 404);
  }

  return c.json(match);
});

// ======================
// CREATE MATCH (optionnel admin/seed)
// ======================
matchRoutes.post("/", async (c) => {
  const body = await c.req.json();

  const match = matchRepo.create({
    homeTeam: body.homeTeam,
    awayTeam: body.awayTeam,
    date: body.date,
    roundId: body.roundId,
    homeScore: null,
    awayScore: null,
  });

  await matchRepo.save(match);

  return c.json(match);
});

// ======================
// SET MATCH RESULT + TRIGGER BET RESOLUTION
// ======================
matchRoutes.patch("/:id/result", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json();

  const match = await matchRepo.findOneBy({ id });

  if (!match) {
    return c.json({ error: "Match not found" }, 404);
  }

  // update score
  match.homeScore = body.homeScore;
  match.awayScore = body.awayScore;

  await matchRepo.save(match);

  // 🔥 TRIGGER BET ENGINE
  await resolveBet(id);

  return c.json({
    message: "Match updated & bets resolved ✔",
    match,
  });
});

export default matchRoutes;