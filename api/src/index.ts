import { Hono } from "hono";
import { AppDataSource } from "./config/data-source";
import authRoutes from "./routes/auth.routes";

const app = new Hono();

AppDataSource.initialize().then(() => {
  console.log("DB connected");
});

app.route("/auth", authRoutes);

export default app;