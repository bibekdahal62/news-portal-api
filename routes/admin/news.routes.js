import express from "express";
import * as newsController from "../../controllers/news.controllers.js";
import auth from "../../middlewares/auth.js";
import { singleImage, handleMulterError } from "../../middlewares/upload.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import {
  newsCreateSchema,
  newsUpdateSchema,
  newsQuerySchema,
} from "../../libs/schema/news.schema.js";

const router = express.Router();

// Admin CRUD
router.post("/", auth, singleImage("image"), handleMulterError, validate(newsCreateSchema), newsController.createNews);
router.get("/", auth, validateQuery(newsQuerySchema), newsController.getAllNews);
router.get("/:id", auth, newsController.getNewsById);
router.put("/:id", auth, singleImage("image"), handleMulterError, validate(newsUpdateSchema), newsController.updateNews);
router.delete("/:id", auth, newsController.deleteNews);
router.patch("/:id/publish", auth, newsController.publishNews);
router.patch("/:id/unpublish", auth, newsController.unpublishNews);

// Public-style featured/breaking/latest/popular (admin can also use)
router.get("/featured", newsController.getFeaturedNews);
router.get("/breaking", newsController.getBreakingNews);
router.get("/latest", newsController.getLatestNews);
router.get("/popular", newsController.getPopularNews);
router.get("/:id/related", newsController.getRelatedNews);

export default router;
