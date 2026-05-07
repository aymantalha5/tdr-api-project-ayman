import app from "./app";
import { AppDataSource } from "./config/database";

const startServer = async () => {
  try {
    // 🔥 INIT DATABASE
    await AppDataSource.initialize();
    console.log("Database connected ✔");
    console.log("DB initialized:", AppDataSource.isInitialized);

    // 🔥 DEBUG DB (AU BON ENDROIT)
    const debug = await AppDataSource.query(
      "SELECT current_database(), inet_server_addr(), inet_server_port()"
    );
    console.log("API DB:", debug);

    // 🔥 START API
    Bun.serve({
      fetch: app.fetch,
      port: 3000,
    });

    console.log("Server running on http://localhost:3000 🚀");
  } catch (error) {
    console.error("Error starting server ❌", error);
  }
};

startServer();