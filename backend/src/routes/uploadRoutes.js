import { Router } from "express";
import {
  removeUploadedImage,
  uploadMediaMiddleware,
  uploadMiddleware,
  uploadMultipleImages,
  uploadSingleImage,
  uploadSingleMedia,
} from "../controllers/uploadController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  uploadMiddleware.single("image"),
  uploadSingleImage
);

router.post(
  "/media",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  uploadMediaMiddleware.single("file"),
  uploadSingleMedia
);

router.post(
  "/multiple",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  uploadMiddleware.array("images", 10),
  uploadMultipleImages
);

router.delete("/", requireAuth, requireRole("super_admin", "admin"), removeUploadedImage);

export default router;
