import { Router } from "express";
import {
  createFaq,
  deleteFaq,
  getAdminFaqs,
  getPublicFaqs,
  updateFaq,
} from "../controllers/faqController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";
import { faqSchema, faqUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.get("/admin/all", requireAuth, requireRole("super_admin", "admin", "editor"), getAdminFaqs);
router.get("/", getPublicFaqs);

router.post(
  "/",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(faqSchema),
  createFaq
);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(faqUpdateSchema),
  updateFaq
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteFaq);

export default router;
