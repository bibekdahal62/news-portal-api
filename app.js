import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import config from "./config/config.js";
import connectDB from "./config/database.js";
import connectCloudinary from "./config/cloudinary.js";

import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";

// Public routes
import homeRoutes from "./routes/public/home.routes.js";
import categoryRoutes from "./routes/public/category.routes.js";
import newsRoutes from "./routes/public/news.routes.js";
import videoRoutes from "./routes/public/video.routes.js";
import galleryRoutes from "./routes/public/gallery.routes.js";
import pageRoutes from "./routes/public/page.routes.js";
import advertisementRoutes from "./routes/public/advertisement.routes.js";
import settingRoutes from "./routes/public/setting.routes.js";
import contactRoutes from "./routes/public/contact.routes.js";

// Admin routes
import adminAuthRoutes from "./routes/admin/auth.routes.js";
import adminDashboardRoutes from "./routes/admin/dashboard.routes.js";
import adminNewsRoutes from "./routes/admin/news.routes.js";
import adminCategoryRoutes from "./routes/admin/category.routes.js";
import adminAdvertisementRoutes from "./routes/admin/advertisement.routes.js";
import adminVideoRoutes from "./routes/admin/video.routes.js";
import adminGalleryRoutes from "./routes/admin/gallery.routes.js";
import adminContactRoutes from "./routes/admin/contact.routes.js";
import adminPageRoutes from "./routes/admin/page.routes.js";
import adminSettingRoutes from "./routes/admin/setting.routes.js";

const app = express();

connectDB();
connectCloudinary();

app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: config.corsOrigin, credentials: true }));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok", name: "news-portal-api", version: "1.0.0" });
});

// Public routes
app.use("/api/home", homeRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/galleries", galleryRoutes);
app.use("/api/pages", pageRoutes);
app.use("/api/advertisements", advertisementRoutes);
app.use("/api/settings", settingRoutes);
app.use("/api/contact", contactRoutes);

// Admin routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/news", adminNewsRoutes);
app.use("/api/admin/categories", adminCategoryRoutes);
app.use("/api/admin/advertisements", adminAdvertisementRoutes);
app.use("/api/admin/videos", adminVideoRoutes);
app.use("/api/admin/galleries", adminGalleryRoutes);
app.use("/api/admin/contacts", adminContactRoutes);
app.use("/api/admin/pages", adminPageRoutes);
app.use("/api/admin/settings", adminSettingRoutes);

// 404 not found
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;
