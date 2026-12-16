import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { registerSchema } from "../validators/auth.schema.js";

const [email, password, fullName = "Quản trị viên"] = process.argv.slice(2);
try {
    const result = registerSchema.safeParse({ email, password, fullName });
    if (!result.success) throw new Error("Dùng: npm run create-admin -- email mật-khẩu tên (mật khẩu ít nhất 8 ký tự, có chữ và số)");
    const data = result.data;
    const hash = await bcrypt.hash(data.password, 10);
    await pool.query(
        `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'admin')
         ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
        [data.fullName, data.email, hash]
    );
    console.log("Đã tạo/cập nhật admin:", data.email);
} catch (err) { console.error(err.message); process.exitCode = 1; }
finally { await pool.end(); }
