import { Router } from "express";
import {
  createEquipment,
  deleteEquipment,
  getAdminEquipment,
  getPublicEquipment,
  getPublicEquipmentBySlug,
  updateEquipment,
} from "../controllers/equipmentController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { equipmentSchema, equipmentUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get(
  "/admin/all",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getAdminEquipment
);
router.get("/", getPublicEquipment);
router.get("/:slug", getPublicEquipmentBySlug);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(equipmentSchema),
  createEquipment
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(equipmentUpdateSchema),
  updateEquipment
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteEquipment);

export default router;
