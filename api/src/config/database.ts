import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Team } from "../entities/Team";
import { Match } from "../entities/Match";
import { Round } from "../entities/Round";
import { Bet } from "../entities/Bet";
import { Odds } from "../entities/Odds";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "trd",
  password: "trd",
  database: "trd_db",
  synchronize: true,
  logging: false,
  entities: [User, Team, Match, Round, Bet, Odds],
});