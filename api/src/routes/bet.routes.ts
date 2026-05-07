import { Hono } from "hono";
import { AppDataSource } from "../config/database";
import { Bet } from "../entities/Bet";
import { User } from "../entities/User";
import { authMiddleware } from "../middlewares/auth.middleware";
import { computeSimpleBet } from "../services/bet.service";

const betRoutes = new Hono();

betRoutes.use("*", authMiddleware);

// 🔥 CREATE BET
betRoutes.post("/", async (c) => {
  const body = await c.req.json();

  const userId = c.get("user").id;

  const userRepo = AppDataSource.getRepository(User);
  const betRepo = AppDataSource.getRepository(Bet);

  const user = await userRepo.findOneBy({ id: userId });

  if (!user) return c.json({ error: "User not found" }, 404);

  if (user.wallet < body.stake) {
    return c.json({ error: "Insufficient balance" }, 400);
  }

  // 💸 deduct stake
  user.wallet -= body.stake;
  await userRepo.save(user);

  const gain = computeSimpleBet(body.odd, body.stake);

  const bet = betRepo.create({
    userId,
    stake: body.stake,
    type: "SIMPLE",
    status: "PENDING",
    gain,
  });

  const saved = await betRepo.save(bet);

  return c.json(saved);
});

// 🔥 GET USER BETS
betRoutes.get("/", async (c) => {
  const userId = c.get("user").id;

  const betRepo = AppDataSource.getRepository(Bet);

  const bets = await betRepo.find({
    where: { userId },
  });

  return c.json(bets);
});

export default betRoutes;