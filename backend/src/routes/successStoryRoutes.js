import { Router } from "express";
import {
  createSuccessStory,
  deleteSuccessStory,
  getAdminSuccessStories,
  getPublicSuccessStories,
  updateSuccessStory,
} from "../controllers/successStoryController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { successStorySchema, successStoryUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", getPublicSuccessStories);
router.get(
  "/admin/all",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getAdminSuccessStories
);
router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(successStorySchema),
  createSuccessStory
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(successStoryUpdateSchema),
  updateSuccessStory
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteSuccessStory);

export default router;
