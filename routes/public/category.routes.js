import express from "express";
import * as categoryController from "../../controllers/category.controllers.js";
import * as newsController from "../../controllers/news.controllers.js";

const router = express.Router();
router.get("/", categoryController.getAll);
router.get("/:slug/news", newsController.getNewsByCategory);
export default router;
