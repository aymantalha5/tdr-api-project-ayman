import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.json({ message: "TRD API OK 🚀" });
});

export default app;