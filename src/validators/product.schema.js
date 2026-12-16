import { z } from "zod";

const intId = z.coerce.number().int().positive().max(2147483647);
const numberInput = schema => z.preprocess(
    value => typeof value === "number" ||
        (typeof value === "string" && value.trim() !== "")
        ? Number(value) : value,
    schema
);

export const productSchema = z.object({
    name: z.string().trim().min(2, "Tên sản phẩm tối thiểu 2 ký tự").max(200),
    price: numberInput(z.number().int().min(0, "Giá không được âm").max(Number.MAX_SAFE_INTEGER)),
    stock: numberInput(z.number().int().min(0, "Tồn kho không được âm").max(4294967295)).default(0),
    categoryId: numberInput(z.number({ error: "Chưa chọn danh mục" })
        .int().positive("Chưa chọn danh mục").max(2147483647)),
    image: z.string().trim().max(500).default(""),
    description: z.string().trim().max(2000).default("")
});

export const productQuerySchema = z.object({
    keyword: z.string().trim().optional(),
    categoryId: intId.optional(),
    minPrice: z.coerce.number().int().min(0).max(Number.MAX_SAFE_INTEGER).optional(),
    maxPrice: z.coerce.number().int().min(0).max(Number.MAX_SAFE_INTEGER).optional(),
    minStock: z.coerce.number().int().min(0).optional(),
    maxStock: z.coerce.number().int().min(0).optional(),
    sort: z.enum(["newest", "price_asc", "price_desc"]).default("newest"),
    page: z.coerce.number().int().min(1).max(2147483647).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12)
});

export const idParamSchema = z.object({
    id: intId
});
