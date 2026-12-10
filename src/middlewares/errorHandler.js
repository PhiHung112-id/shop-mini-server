export function notFound(req, res) {
    res.status(404).json({
        message: `Không tìm thấy ${req.method} ${req.originalUrl}`
    });
}

export function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);

    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
            message: "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)"
        });
    }

    if (err.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
            message: "Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)"
        });
    }

    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Dữ liệu bị trùng" });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "JSON không hợp lệ" });
    }

    if (err.code === "ER_LOCK_DEADLOCK" || err.code === "ER_LOCK_WAIT_TIMEOUT") {
        return res.status(409).json({ message: "Dữ liệu đang được cập nhật, vui lòng thử lại" });
    }

    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({
        message: status === 500 ? "Lỗi máy chủ, vui lòng thử lại sau" : err.message
    });
}
