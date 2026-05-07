import { Hono } from "hono";

import authRoutes from "./routes/auth.routes";
import matchRoutes from "./routes/match.routes";
import betRoutes from "./routes/bet.routes";
import teamRoutes from "./routes/team.routes";
import roundRoutes from "./routes/round.routes";
import userRoutes from "./routes/user.routes"; // ✅ AJOUT

const app = new Hono();

// ======================
// HEALTH CHECK
// ======================
app.get("/", (c) => {
  return c.json({
    status: "TRD API running 🚀",
  });
});

// ======================
// ROUTES API
// ======================

// 🔐 Auth
app.route("/auth", authRoutes);

// ⚽ Core business
app.route("/matches", matchRoutes);
app.route("/bets", betRoutes);

// 📊 Data
app.route("/teams", teamRoutes);
app.route("/rounds", roundRoutes);

// 👤 Users (wallet / debug / validation projet)
app.route("/users", userRoutes);

export default app;