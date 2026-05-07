import { AppDataSource } from "../config/database";
import { Bet } from "../entities/Bet";
import { User } from "../entities/User";
import { Match } from "../entities/Match";

export const computeSimpleBet = (odd: number, stake: number) => {
  return +(odd * stake).toFixed(2);
};

export const computeCombinedBet = (odds: number[], stake: number) => {
  const product = odds.reduce((a, b) => a * b, 1);
  return +(product * stake).toFixed(2);
};

// 🔥 créer un pari simple
export const createSimpleBet = async (
  userId: number,
  matchId: number,
  odd: number,
  stake: number
) => {
  const userRepo = AppDataSource.getRepository(User);
  const betRepo = AppDataSource.getRepository(Bet);

  const user = await userRepo.findOneBy({ id: userId });

  if (!user) throw new Error("User not found");

  if (user.wallet < stake) {
    throw new Error("Insufficient balance");
  }

  user.wallet -= stake;
  await userRepo.save(user);

  const gain = computeSimpleBet(odd, stake);

  const bet = betRepo.create({
    userId,
    stake,
    type: "SIMPLE",
    status: "PENDING",
    gain,
  });

  return await betRepo.save(bet);
};