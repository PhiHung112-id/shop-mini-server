import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes.js";
import { products } from "./data/products.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/products", productRoutes);

app.get("/api/categories", (req, res) => {
    res.json([...new Set(products.map(p => p.category))]);
});

app.use((req, res) => {
    res.status(404).json({
        message: `Không tìm thấy ${req.method} ${req.originalUrl}`
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "JSON không hợp lệ" });
    }
    next(err);
});

export default app;
