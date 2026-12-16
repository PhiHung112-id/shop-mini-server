import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";
import { signToken } from "../utils/token.js";
import { HttpError } from "../utils/HttpError.js";

export async function register(req, res) {
    const { fullName, email, password } = req.valid.body;
    if (await User.findByEmail(email)) throw new HttpError(409, "Email đã được đăng ký");
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName, email, passwordHash });
    res.status(201).json({ user, token: signToken(user) });
}
export async function login(req, res) {
    const { email, password } = req.valid.body;
    const found = await User.findByEmail(email);
    if (!found || !await bcrypt.compare(password, found.passwordHash)) {
        throw new HttpError(401, "Email hoặc mật khẩu không đúng");
    }
    const { passwordHash: _omit, ...user } = found;
    res.json({ user, token: signToken(user) });
}
export function me(req, res) { res.json(req.user); }
export async function changePassword(req, res) {
    const { oldPassword, newPassword } = req.valid.body;
    const found = await User.findByEmail(req.user.email);
    if (!found || !await bcrypt.compare(oldPassword, found.passwordHash)) {
        throw new HttpError(400, "Mật khẩu cũ không đúng");
    }
    await User.updatePassword(req.user.id, await bcrypt.hash(newPassword, 10));
    res.json({ message: "Đã đổi mật khẩu" });
}
