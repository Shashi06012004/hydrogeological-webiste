import { Router } from "express";
import {
  createTestimonial,
  deleteTestimonial,
  getAdminTestimonials,
  getPublicTestimonials,
  updateTestimonial,
} from "../controllers/testimonialController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { testimonialSchema, testimonialUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get(
  "/admin/all",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  getAdminTestimonials
);
router.get("/", getPublicTestimonials);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(testimonialSchema),
  createTestimonial
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(testimonialUpdateSchema),
  updateTestimonial
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteTestimonial);

export default router;
