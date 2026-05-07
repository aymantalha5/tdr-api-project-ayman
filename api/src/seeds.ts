import "reflect-metadata";
import { AppDataSource } from "./config/database";
import { Team } from "./entities/Team";
import { Match } from "./entities/Match";
import { Round } from "./entities/Round";

const teams = [
  "Juventus", "Milan", "Inter", "Napoli", "Roma",
  "Lazio", "Atalanta", "Fiorentina", "Torino", "Bologna",
  "Udinese", "Sassuolo", "Empoli", "Cagliari", "Verona",
  "Genoa", "Parma", "Lecce", "Monza", "Salernitana"
];

const random = (min: number, max: number) =>
  +(Math.random() * (max - min) + min).toFixed(2);

const getDate = (i: number) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
};

AppDataSource.initialize().then(async () => {
  console.log("Seeding START...");

  const teamRepo = AppDataSource.getRepository(Team);
  const matchRepo = AppDataSource.getRepository(Match);
  const roundRepo = AppDataSource.getRepository(Round);

  // =========================
  // 0. RESET TABLES (IMPORTANT)
  // =========================
  await matchRepo.query(`TRUNCATE TABLE "match" RESTART IDENTITY CASCADE`);
  await teamRepo.query(`TRUNCATE TABLE "team" RESTART IDENTITY CASCADE`);
  await roundRepo.query(`TRUNCATE TABLE "round" RESTART IDENTITY CASCADE`);

  // =========================
  // 1. ROUNDS (1 → 38)
  // =========================
  const rounds = [];
  for (let i = 1; i <= 38; i++) {
    const r = roundRepo.create({ number: i });
    rounds.push(await roundRepo.save(r));
  }

  // =========================
  // 2. TEAMS
  // =========================
  const savedTeams = [];

  for (const name of teams) {
    const team = teamRepo.create({
      name,
      city: name,
    });

    savedTeams.push(await teamRepo.save(team));
  }

  // =========================
  // 3. MATCHES
  // =========================
  let matchIndex = 0;
  let roundIndex = 0;

  for (let i = 0; i < savedTeams.length; i++) {
    for (let j = i + 1; j < savedTeams.length; j++) {

      const round = rounds[roundIndex % rounds.length];

      const match = matchRepo.create({
        homeTeam: savedTeams[i].name,
        awayTeam: savedTeams[j].name,
        date: getDate(matchIndex),
        roundId: round.id,
        homeScore: null,
        awayScore: null,
      });

      await matchRepo.save(match);

      matchIndex++;
      roundIndex++;
    }
  }

  console.log("Seeding DONE ✔ (IDs reset to 1)");
  process.exit(0);
});