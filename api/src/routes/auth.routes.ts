import { Hono } from "hono";
import { hashPassword, comparePassword } from "../utils/bcrypt";
import { signToken } from "../utils/jwt";

const authRoutes = new Hono();

const users: any[] = []; // mock simple (remplacé par repo plus tard)

// REGISTER
authRoutes.post("/register", async (c) => {
  const body = await c.req.json();

  const hashed = await hashPassword(body.password);

  const user = {
    id: users.length + 1,
    email: body.email,
    password: hashed,
    role: "BETTOR",
    wallet: 100,
  };

  users.push(user);

  return c.json({ user });
});

// LOGIN
authRoutes.post("/login", async (c) => {
  const body = await c.req.json();

  const user = users.find((u) => u.email === body.email);

  if (!user) return c.json({ error: "User not found" }, 404);

  const valid = await comparePassword(body.password, user.password);

  if (!valid) return c.json({ error: "Invalid password" }, 401);

  const token = signToken({ id: user.id, role: user.role });

  return c.json({ token });
});

export default authRoutes;