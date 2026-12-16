import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { orderSchema, orderQuerySchema, orderStatusSchema } from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

import { requireAuth, requireRole } from "../middlewares/auth.js";

const router = Router();
router.use(requireAuth);

router.get("/", requireRole("admin"), validate(orderQuerySchema, "query"), orderController.getAll);
router.post("/", validate(orderSchema), orderController.create);
router.get("/my", orderController.getMine);
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);
router.patch("/:id/status", requireRole("admin"), validate(idParamSchema, "params"), validate(orderStatusSchema), orderController.updateStatus);

export default router;
