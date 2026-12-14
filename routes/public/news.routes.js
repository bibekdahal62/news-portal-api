import express from "express";
import * as newsController from "../../controllers/news.controllers.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { newsQuerySchema } from "../../libs/schema/news.schema.js";

const router = express.Router();

router.get("/", validateQuery(newsQuerySchema), newsController.getAllNews);
router.get("/featured", newsController.getFeaturedNews);
router.get("/breaking", newsController.getBreakingNews);
router.get("/latest", newsController.getLatestNews);
router.get("/popular", newsController.getPopularNews);
router.get("/:id/related", newsController.getRelatedNews);
router.get("/:slug", newsController.getNewsBySlug);

export default router;
