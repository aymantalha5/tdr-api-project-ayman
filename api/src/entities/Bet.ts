import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export type BetType = "SIMPLE" | "COMBINED";
export type BetStatus = "PENDING" | "WON" | "LOST";

@Entity()
export class Bet {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  userId!: number;

  @Column({ type: "float" })
  stake!: number;

  @Column({ type: "varchar" })
  type!: BetType;

  @Column({ type: "varchar", default: "PENDING" })
  status!: BetStatus;

  @Column({ type: "float", nullable: true })
  gain!: number | null;
}