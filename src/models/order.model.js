import pool from "../config/db.js";
import { HttpError } from "../utils/HttpError.js";

const SELECT_ORDER = `
    SELECT id, user_id AS userId, customer_name AS customerName, phone, address,
           total, status, created_at AS createdAt
    FROM orders`;

export async function findAll({ status } = {}) {
    const [rows] = await pool.query(
        `${SELECT_ORDER}${status ? " WHERE status = ?" : ""} ORDER BY id DESC`,
        status ? [status] : []
    );
    return rows;
}

export async function findById(id, db = pool) {
    const [orders] = await db.query(`${SELECT_ORDER} WHERE id = ?`, [id]);
    if (!orders[0]) return undefined;

    const [items] = await db.query(
        `SELECT oi.product_id AS productId, p.name, oi.quantity, oi.unit_price AS unitPrice
         FROM order_items oi JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ? ORDER BY oi.id`, [id]
    );
    return { ...orders[0], items };
}

export async function create({ customerName, phone, address, items, userId = null }) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        let total = 0;
        const lines = [];
        // Khóa sản phẩm theo thứ tự ID để giảm nguy cơ deadlock.
        for (const { productId, quantity } of [...items].sort((a, b) => a.productId - b.productId)) {
            const [rows] = await conn.query(
                "SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE",
                [productId]
            );
            const product = rows[0];

            if (!product) throw new HttpError(400, `Sản phẩm #${productId} không tồn tại`);
            if (product.stock < quantity) {
                throw new HttpError(409, `"${product.name}" chỉ còn ${product.stock} sản phẩm`);
            }

            const price = Number(product.price);
            total += price * quantity;
            if (!Number.isSafeInteger(price) || !Number.isSafeInteger(total)) {
                throw new HttpError(400, "Tổng tiền vượt giới hạn xử lý");
            }
            lines.push({ ...product, price, quantity });
        }

        const [result] = await conn.query(
            `INSERT INTO orders (user_id, customer_name, phone, address, total)
             VALUES (?, ?, ?, ?, ?)`,
            [userId, customerName, phone, address, total]
        );
        const orderId = result.insertId;

        for (const line of lines) {
            await conn.query(
                "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
                [orderId, line.id, line.quantity, line.price]
            );
            await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [line.quantity, line.id]);
        }

        const order = await findById(orderId, conn);
        await conn.commit();
        return order;
    } catch (err) {
        await conn.rollback();
        throw err;
    } finally {
        conn.release();
    }
}

export async function updateStatus(id, status) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const [rows] = await conn.query("SELECT status FROM orders WHERE id = ? FOR UPDATE", [id]);
        const order = rows[0];
        if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");

        if (order.status === "cancelled" && status !== "cancelled") {
            throw new HttpError(409, "Không thể mở lại đơn hàng đã hủy");
        }

        const transitions = {
            pending: ["confirmed", "cancelled"],
            confirmed: ["shipping", "cancelled"],
            shipping: ["done", "cancelled"],
            done: [], cancelled: []
        };
        if (status !== order.status && !transitions[order.status].includes(status)) {
            throw new HttpError(409, "Không thể chuyển sang trạng thái này");
        }

        // Chỉ hoàn kho khi chuyển sang cancelled lần đầu.
        if (status === "cancelled" && order.status !== "cancelled") {
            const [items] = await conn.query(
                "SELECT product_id, quantity FROM order_items WHERE order_id = ? ORDER BY product_id",
                [id]
            );
            for (const item of items) {
                await conn.query(
                    "UPDATE products SET stock = stock + ? WHERE id = ?",
                    [item.quantity, item.product_id]
                );
            }
        }

        await conn.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
        const updated = await findById(id, conn);
        await conn.commit();
        return updated;
    } catch (err) {
        await conn.rollback();
        throw err;
    } finally {
        conn.release();
    }
}

export async function findByUser(userId) {
    const [rows] = await pool.query(
        "SELECT id, total, status, created_at AS createdAt FROM orders WHERE user_id = ? ORDER BY id DESC", [userId]
    );
    return rows;
}
