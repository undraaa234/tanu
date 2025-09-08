"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_js_1 = require("../models/User.js");
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password)
            return res.status(400).json({ message: "Бүх талбарыг бөглөнө үү" });
        const existingUser = await User_js_1.User.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: "Имэйл аль хэдийн бүртгэлтэй" });
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const newUser = await User_js_1.User.create({
            name,
            email,
            password: hashedPassword,
        });
        res.status(201).json({ message: "Амжилттай бүртгэгдлээ", user: newUser });
    }
    catch (err) {
        res.status(500).json({ message: "Серверийн алдаа", error: err });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User_js_1.User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Имэйл буруу байна" });
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Нууц үг буруу байна" });
        const token = jsonwebtoken_1.default.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });
        res.json({
            message: "Амжилттай нэвтэрлээ",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    }
    catch (err) {
        res.status(500).json({ message: "Серверийн алдаа", error: err });
    }
};
exports.login = login;
