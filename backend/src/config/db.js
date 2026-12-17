import mongoose from "mongoose";
import { env } from "./env.js";

let memoryServer = null;

export async function connectDatabase() {
  mongoose.set("strictQuery", true);

  if (env.useInMemoryDb) {
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.log("[DB] Connected to in-memory MongoDB instance (development/evaluation mode)");
    return;
  }

  await mongoose.connect(env.mongodbUri);
  console.log("[DB] Connected to MongoDB");
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
