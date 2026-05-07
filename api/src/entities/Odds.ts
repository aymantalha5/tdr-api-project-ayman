import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { Match } from "./Match";

@Entity()
export class Odds {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Match)
  @JoinColumn()
  match!: Match;

  @Column({ type: "float" })
  homeWin!: number;

  @Column({ type: "float" })
  draw!: number;

  @Column({ type: "float" })
  awayWin!: number;
}