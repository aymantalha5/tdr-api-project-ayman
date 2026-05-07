import { AppDataSource } from "../config/database";
import { Bet } from "../entities/Bet";
import { Match } from "../entities/Match";
import { User } from "../entities/User";

export const resolveBet = async (matchId: number) => {
  const betRepo = AppDataSource.getRepository(Bet);
  const matchRepo = AppDataSource.getRepository(Match);
  const userRepo = AppDataSource.getRepository(User);

  const match = await matchRepo.findOneBy({ id: matchId });
  if (!match || match.homeScore === null || match.awayScore === null) return;

  const bets = await betRepo.find();

  for (const bet of bets) {
    if (bet.status !== "PENDING") continue;

    const isHomeWin = match.homeScore > match.awayScore;
    const isAwayWin = match.homeScore < match.awayScore;
    const isDraw = match.homeScore === match.awayScore;

    let won = false;

    if (bet.matchId === match.id) {
      if (
        (bet.prediction === "HOME" && isHomeWin) ||
        (bet.prediction === "AWAY" && isAwayWin) ||
        (bet.prediction === "DRAW" && isDraw)
      ) {
        won = true;
      }
    }

    const user = await userRepo.findOneBy({ id: bet.userId });

    if (!user) continue;

    if (won) {
      bet.status = "WON";
      bet.gain = bet.stake * bet.odd;
      user.wallet += bet.gain;
    } else {
      bet.status = "LOST";
      bet.gain = 0;
    }

    await userRepo.save(user);
    await betRepo.save(bet);
  }
};