import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

// Cấu hình biến môi trường
dotenv.config();

// Khởi tạo Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Bảo mật HTTP headers
app.use(cors()); // Cho phép Cross-Origin Resource Sharing
app.use(morgan("combined")); // Logging requests
app.use(express.json()); // Parse JSON requests

// Route cơ bản
app.get("/", (req, res) => {
  res.json({ message: "Server đang hoạt động!" });
});

// Bắt đầu server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy trên cổng ${PORT}`);
});
