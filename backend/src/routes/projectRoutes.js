import { Router } from "express";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  getPublicProjectBySlug,
  getPublicProjects,
  updateProject,
} from "../controllers/projectController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { projectSchema, projectUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get(
  "/admin/all",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getAdminProjects
);
router.get("/", getPublicProjects);
router.get("/:slug", getPublicProjectBySlug);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(projectSchema),
  createProject
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(projectUpdateSchema),
  updateProject
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteProject);

export default router;
