import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  mongodbUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/groundwater_platform",
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === "true",
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === "production"
      ? ""
      : "dev_only_fallback_secret_change_before_production_32chars"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  cookieSecure: process.env.COOKIE_SECURE === "true" || process.env.NODE_ENV === "production",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
    folder: process.env.CLOUDINARY_FOLDER || "groundwater-platform",
  },
  isCloudinaryConfigured() {
    return Boolean(
      this.cloudinary.cloudName && this.cloudinary.apiKey && this.cloudinary.apiSecret
    );
  },
};

if (env.nodeEnv === "production" && (!env.jwtSecret || env.jwtSecret.length < 32)) {
  throw new Error("FATAL: JWT_SECRET must be set to at least 32 characters in production.");
}
