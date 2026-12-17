import { Router } from "express";
import {
  createService,
  deleteService,
  getAdminServices,
  getPublicServiceBySlug,
  getPublicServices,
  updateService,
} from "../controllers/serviceController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { serviceSchema, serviceUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/admin/all", requireAuth, requireRole("super_admin", "admin", "editor"), getAdminServices);
router.get("/", getPublicServices);
router.get("/:slug", getPublicServiceBySlug);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(serviceSchema),
  createService
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(serviceUpdateSchema),
  updateService
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteService);

export default router;
