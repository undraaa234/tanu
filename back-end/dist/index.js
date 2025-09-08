"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = __importDefault(require("body-parser"));
const auth_js_1 = __importDefault(require("./routes/auth.js"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
// Routes
app.use("/auth", auth_js_1.default);
// MongoDB connect
mongoose_1.default
    .connect(process.env.MONGO_URI)
    .then(() => {
    console.log("✅ MongoDB холбогдлоо");
    app.listen(PORT, () => console.log(`Asjiiinaa ${PORT}`));
})
    .catch((err) => console.error("❌ MongoDB error: ", err));
