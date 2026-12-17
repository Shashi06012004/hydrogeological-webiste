import { connectDatabase, disconnectDatabase } from "../config/db.js";
import { seedDatabase } from "./seedData.js";

async function runSeed() {
  try {
    await connectDatabase();
    await seedDatabase();
    console.log("[Seed] Database seeding completed successfully.");
    await disconnectDatabase();
    process.exit(0);
  } catch (err) {
    console.error("[Seed] Error seeding database:", err);
    process.exit(1);
  }
}

runSeed();
