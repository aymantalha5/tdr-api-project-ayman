import { Hono } from "hono";
import { AppDataSource } from "../config/database";
import { Round } from "../entities/Round";

const roundRoutes = new Hono();

// GET all rounds
roundRoutes.get("/", async (c) => {
  const repo = AppDataSource.getRepository(Round);
  const rounds = await repo.find();
  return c.json(rounds);
});

export default roundRoutes;