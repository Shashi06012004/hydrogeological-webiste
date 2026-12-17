import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { seedDatabase } from "./scripts/seedData.js";

async function bootstrap() {
  try {
    await connectDatabase();

    if (env.useInMemoryDb) {
      await seedDatabase();
    }

    const app = createApp();
    const server = app.listen(env.port, () => {
      console.log(`[API] Groundwater Intelligence Platform listening on port ${env.port}`);
    });

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `[API] Port ${env.port} is already in use. Stop the existing process or change PORT in backend/.env.`
        );
        process.exit(1);
      }
      throw err;
    });
  } catch (err) {
    console.error("[API] Failed to start server:", err);
    process.exit(1);
  }
}

bootstrap();
