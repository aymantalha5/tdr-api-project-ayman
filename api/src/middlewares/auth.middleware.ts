import { verifyToken } from "../utils/jwt";

export const authMiddleware = async (c: any, next: any) => {
  const header = c.req.header("Authorization");

  if (!header) return c.json({ error: "Unauthorized" }, 401);

  const token = header.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    c.set("user", decoded);
    await next();
  } catch {
    return c.json({ error: "Invalid token" }, 401);
  }
};