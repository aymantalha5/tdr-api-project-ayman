import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Round {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int", unique: true })
  number!: number; // 1 à 38
}