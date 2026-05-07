import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export type Role = "ANON" | "BETTOR" | "BOOKMAKER";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar" })
  password!: string;

  @Column({ type: "varchar", default: "BETTOR" })
  role!: Role;

  @Column({ type: "int", default: 100 })
  wallet!: number;
}