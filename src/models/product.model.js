import pool from "../config/db.js";

const SELECT_PRODUCT = `
    SELECT p.id, p.name, p.price, p.image_url AS image, p.description,
           p.stock, p.category_id AS categoryId, c.name AS category
    FROM products p
    JOIN categories c ON c.id = p.category_id`;

const ORDER_BY = {
    newest: "p.id DESC",
    price_asc: "p.price ASC, p.id ASC",
    price_desc: "p.price DESC, p.id ASC"
};

export async function findAll({ keyword, categoryId, minPrice, maxPrice, minStock, maxStock, sort = "newest", page = 1, limit = 12 }) {
    const where = [];
    const params = [];

    if (keyword) {
        where.push("p.name LIKE ?");
        params.push(`%${keyword}%`);
    }
    if (categoryId) {
        where.push("p.category_id = ?");
        params.push(categoryId);
    }

    if (minPrice !== undefined) { where.push("p.price >= ?"); params.push(minPrice); }
    if (maxPrice !== undefined) { where.push("p.price <= ?"); params.push(maxPrice); }
    if (minStock !== undefined) { where.push("p.stock >= ?"); params.push(minStock); }
    if (maxStock !== undefined) { where.push("p.stock <= ?"); params.push(maxStock); }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const offset = (page - 1) * limit;

    const [items] = await pool.query(
        `${SELECT_PRODUCT} ${whereSql} ORDER BY ${ORDER_BY[sort]} LIMIT ? OFFSET ?`,
        [...params, limit, offset]
    );

    const [[{ total }]] = await pool.query(
        `SELECT COUNT(*) AS total FROM products p ${whereSql}`, params
    );

    return { items, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) };
}

export async function findById(id) {
    const [rows] = await pool.query(`${SELECT_PRODUCT} WHERE p.id = ?`, [id]);
    return rows[0];
}

export async function create(data) {
    const [result] = await pool.query(
        `INSERT INTO products (name, price, image_url, description, stock, category_id)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [data.name, data.price, data.image, data.description, data.stock, data.categoryId]
    );
    return findById(result.insertId);
}

export async function update(id, data) {
    const [result] = await pool.query(
        `UPDATE products
         SET name = ?, price = ?, image_url = ?, description = ?, stock = ?, category_id = ?
         WHERE id = ?`,
        [data.name, data.price, data.image, data.description, data.stock, data.categoryId, id]
    );
    if (result.affectedRows === 0) return undefined;
    return findById(id);
}

export async function remove(id) {
    const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);
    return result.affectedRows > 0;
}
