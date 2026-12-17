import { Router } from "express";
import { getCurrentAdmin, login, logout } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";
import { validateBody } from "../middleware/validateRequest.js";
import { loginSchema } from "../validators/schemas.js";

const router = Router();

router.post("/login", authLimiter, validateBody(loginSchema), login);
router.post("/logout", logout);
router.get("/me", requireAuth, getCurrentAdmin);

export default router;
