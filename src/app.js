import express from "express";
import helmet from "helmet";
import authRoutes from "./routes/auth.routes.js";
import cors from "cors";
import { z } from "zod";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

z.config(z.locales.vi());

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error("Thiếu JWT_SECRET (cần ít nhất 32 ký tự)");
const app = express();
app.use(helmet());

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
