import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import * as Auth from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth } from "../middlewares/auth.js";
import { loginSchema, registerSchema, passwordSchema } from "../validators/auth.schema.js";

const router = Router();
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, limit: 10,
    message: { message: "Thử quá nhiều lần, vui lòng đợi 15 phút" }
});
router.post("/register", validate(registerSchema), Auth.register);
router.post("/login", loginLimiter, validate(loginSchema), Auth.login);
router.get("/me", requireAuth, Auth.me);
router.put("/password", requireAuth, validate(passwordSchema), Auth.changePassword);
export default router;
