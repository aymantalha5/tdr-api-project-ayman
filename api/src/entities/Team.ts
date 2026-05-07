import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Team {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true })
  name!: string;

  @Column({ type: "varchar" })
  city!: string;

  @Column({ type: "int", default: 0 })
  points!: number;
}