import { Hono } from "hono";
import { AppDataSource } from "../config/database";
import { User } from "../entities/User";

const userRoutes = new Hono();

// GET ALL USERS
userRoutes.get("/", async (c) => {
  const repo = AppDataSource.getRepository(User);
  const users = await repo.find();
  return c.json(users);
});

export default userRoutes;