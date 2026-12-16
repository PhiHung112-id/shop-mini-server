import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ")).refine(v => v.length <= 150, "Email quá dài");
const password = z.string().min(8, "Mật khẩu tối thiểu 8 ký tự")
    .regex(/[A-Za-z]/, "Mật khẩu phải có chữ")
    .regex(/\d/, "Mật khẩu phải có số")
    .refine(v => Buffer.byteLength(v, "utf8") <= 72, "Mật khẩu tối đa 72 byte");

export const registerSchema = z.object({
    fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
    email, password
});
export const loginSchema = z.object({ email, password: z.string().min(1, "Nhập mật khẩu") });
export const passwordSchema = z.object({ oldPassword: z.string().min(1), newPassword: password });
