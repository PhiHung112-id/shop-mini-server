import { products, generateId } from "../data/products.js";

function isValidProduct({ name, price, category, stock }) {
    return (
        typeof name === "string" && name.trim() !== "" &&
        Number.isSafeInteger(price) && price >= 0 &&
        typeof category === "string" && category.trim() !== "" &&
        Number.isInteger(stock) && stock >= 0
    );
}

export function getAll(req, res) {
    const { keyword = "", category } = req.query;
    const kw = String(keyword).toLowerCase();
    res.json(products.filter(p =>
        p.name.toLowerCase().includes(kw) &&
        (!category || p.category === category)
    ));
}

export function getById(req, res) {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    res.json(product);
}

export function create(req, res) {
    const { name, price, category, stock = 0 } = req.body ?? {};
    if (!isValidProduct({ name, price, category, stock })) {
        return res.status(400).json({ message: "Dữ liệu sản phẩm không hợp lệ" });
    }
    const product = { id: generateId(), name, price, category, stock };
    products.push(product);
    res.status(201).json(product);
}

export function update(req, res) {
    const index = products.findIndex(p => p.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    const old = products[index];
    const {
        name = old.name,
        price = old.price,
        category = old.category,
        stock = old.stock
    } = req.body ?? {};
    if (!isValidProduct({ name, price, category, stock })) {
        return res.status(400).json({ message: "Dữ liệu sản phẩm không hợp lệ" });
    }
    products[index] = { id: old.id, name, price, category, stock };
    res.json(products[index]);
}

export function remove(req, res) {
    const index = products.findIndex(p => p.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    products.splice(index, 1);
    res.status(204).end();
}

export function updateStock(req, res) {
    const product = products.find(p => p.id === Number(req.params.id));
    if (!product) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
    const { stock } = req.body ?? {};
    if (Object.keys(req.body ?? {}).length !== 1 ||
        !Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({ message: "Số lượng tồn kho không hợp lệ" });
    }
    product.stock = stock;
    res.json(product);
}
