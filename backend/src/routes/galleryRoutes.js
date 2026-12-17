import { Router } from "express";
import {
  createGalleryItem,
  deleteGalleryItem,
  getAdminGallery,
  getPublicGallery,
  updateGalleryItem,
} from "../controllers/galleryController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { gallerySchema, galleryUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get(
  "/admin/all",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getAdminGallery
);
router.get("/", getPublicGallery);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(gallerySchema),
  createGalleryItem
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(galleryUpdateSchema),
  updateGalleryItem
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteGalleryItem);

export default router;
