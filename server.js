import express from "express";

import config from "./config/config.js";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import newsRoutes from "./routes/news.routes.js";

import connectDB from "./config/database.js";
import connectCloudinary from "./config/cloudinary.js";

import cookieParser from "cookie-parser";

import multer from "multer";

const app = express();

connectDB();

connectCloudinary();

const upload = multer({
  storage: multer.memoryStorage(), // Store files in memory
})


app.use(express.json()); // to use req.body

app.use(cookieParser()); // to use req.cookies

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    name: "news-portal-api",
    version: "0.1.0",
    port: config.port,
  });
});

app.use("/api/auth/", authRoutes);

app.use("/api/user/", userRoutes);

app.use("/api/categories/", categoryRoutes);

app.use("/api/news/", upload.single("image"), newsRoutes);

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
