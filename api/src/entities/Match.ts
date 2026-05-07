import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Match {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  homeTeam!: string;

  @Column({ type: "varchar" })
  awayTeam!: string;

  @Column({ type: "timestamp" })
  date!: Date;

  @Column({ type: "int", nullable: true })
  homeScore!: number | null;

  @Column({ type: "int", nullable: true })
  awayScore!: number | null;

  @Column({ type: "int" })
  roundId!: number;
}