import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorMiddleware.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { Equipment } from "./models/Equipment.js";
import { Project } from "./models/Project.js";
import { Service } from "./models/Service.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import equipmentRoutes from "./routes/equipmentRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import successStoryRoutes from "./routes/successStoryRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import { LOCAL_UPLOADS_DIR } from "./services/uploadService.js";

const DISTRICT_SLUGS = [
  "warangal",
  "hanumakonda",
  "karimnagar",
  "khammam",
  "nalgonda",
  "nizamabad",
  "suryapet",
  "siddipet",
  "mahabubnagar",
  "hyderabad",
  "vijayawada",
  "guntur",
  "tirupati",
  "kurnool",
  "nellore",
  "visakhapatnam",
  "rajahmundry",
  "anantapur",
];

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );

  const allowedOrigins = env.frontendUrl
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error("Origin not permitted by CORS policy"));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true, limit: "2mb" }));
  app.use(cookieParser());

  if (env.nodeEnv !== "test") {
    app.use(morgan("combined"));
  }

  app.use("/uploads", express.static(LOCAL_UPLOADS_DIR));

  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      success: true,
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/sitemap.xml", async (_req, res, next) => {
    try {
      const baseUrl = allowedOrigins[0] || "http://localhost:5173";
      const [services, equipment, projects] = await Promise.all([
        Service.find({ status: "published" }).select("slug updatedAt").lean(),
        Equipment.find({ status: "published" }).select("slug updatedAt").lean(),
        Project.find({ status: "published" }).select("slug updatedAt").lean(),
      ]);

      const staticPaths = [
        "/",
        "/about",
        "/services",
        "/success-stories",
        "/instruments",
        "/gallery",
        "/projects",
        "/how-it-works",
        "/contact",
        "/privacy-policy",
        "/terms",
      ];

      const urls = [
        ...staticPaths.map((p) => `<url><loc>${baseUrl}${p}</loc><changefreq>weekly</changefreq></url>`),
        ...DISTRICT_SLUGS.map(
          (d) => `<url><loc>${baseUrl}/locations/${d}</loc><changefreq>weekly</changefreq></url>`
        ),
        ...services.map(
          (s) =>
            `<url><loc>${baseUrl}/services/${s.slug}</loc><lastmod>${new Date(s.updatedAt).toISOString()}</lastmod></url>`
        ),
        ...equipment.map(
          (e) =>
            `<url><loc>${baseUrl}/instruments#${e.slug}</loc><lastmod>${new Date(e.updatedAt).toISOString()}</lastmod></url>`
        ),
        ...projects.map(
          (p) =>
            `<url><loc>${baseUrl}/projects#${p.slug}</loc><lastmod>${new Date(p.updatedAt).toISOString()}</lastmod></url>`
        ),
      ];

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
      res.type("application/xml").send(xml);
    } catch (err) {
      next(err);
    }
  });

  app.use("/api", apiLimiter);
  app.use("/api/auth", authRoutes);
  app.use("/api/services", serviceRoutes);
  app.use("/api/equipment", equipmentRoutes);
  app.use("/api/gallery", galleryRoutes);
  app.use("/api/projects", projectRoutes);
  app.use("/api/success-stories", successStoryRoutes);
  app.use("/api/faqs", faqRoutes);
  app.use("/api/enquiries", enquiryRoutes);
  app.use("/api/settings", settingsRoutes);
  app.use("/api/testimonials", testimonialRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/upload", uploadRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
