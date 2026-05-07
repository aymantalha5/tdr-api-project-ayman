import { Hono } from "hono";
import { AppDataSource } from "../config/database";
import { Team } from "../entities/Team";

const teamRoutes = new Hono();

// GET all teams
teamRoutes.get("/", async (c) => {
  const repo = AppDataSource.getRepository(Team);
  const teams = await repo.find();
  return c.json(teams);
});

export default teamRoutes;