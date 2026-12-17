import { Router } from "express";
import {
  createEnquiry,
  deleteEnquiry,
  getAdminEnquiries,
  getAdminEnquiryById,
  updateEnquiry,
} from "../controllers/enquiryController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { enquiryLimiter } from "../middleware/rateLimiter.js";
import { validateBody } from "../middleware/validateRequest.js";
import { enquiryCreateSchema, enquiryUpdateSchema } from "../validators/schemas.js";

const router = Router();

router.post("/", enquiryLimiter, validateBody(enquiryCreateSchema), createEnquiry);

router.get("/", requireAuth, requireRole("super_admin", "admin", "editor"), getAdminEnquiries);
router.get("/:id", requireAuth, requireRole("super_admin", "admin", "editor"), getAdminEnquiryById);
router.put(
  "/:id",
  requireAuth,
  requireRole("super_admin", "admin", "editor"),
  validateBody(enquiryUpdateSchema),
  updateEnquiry
);
router.delete("/:id", requireAuth, requireRole("super_admin", "admin"), deleteEnquiry);

export default router;
