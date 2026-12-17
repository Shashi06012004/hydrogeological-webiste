import { Router } from "express";
import { getDashboardStats } from "../controllers/dashboardController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get(
  "/dashboard",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getDashboardStats
);

export default router;
