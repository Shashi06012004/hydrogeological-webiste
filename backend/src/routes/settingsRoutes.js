import { Router } from "express";
import { getPublicSettings, updateBusinessSettings } from "../controllers/settingsController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { businessSettingsSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", getPublicSettings);
router.put(
  "/",
  requireAuth,
  requireRole("super_admin", "admin"),
  validateBody(businessSettingsSchema),
  updateBusinessSettings
);

export default router;
