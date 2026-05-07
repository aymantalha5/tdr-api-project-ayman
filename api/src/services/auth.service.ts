import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/database";

// REGISTER (tu gardes ta version actuelle OK)

// ======================
// LOGIN (REMPLACER ICI)
// ======================
export const login = async (email: string, password: string) => {
  console.log("🔐 LOGIN:", email);

  if (!AppDataSource.isInitialized) {
    throw new Error("Database not initialized");
  }

  const result = await AppDataSource.query(
    `SELECT * FROM "user" WHERE email = $1`,
    [email]
  );

  const user = result[0];

  if (!user) {
    throw new Error("User not found");
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    throw new Error("Invalid password");
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1d" }
  );

  return token;
};