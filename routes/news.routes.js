import express from "express";
import newsController from "../controllers/news.controllers.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ROLE_ADMIN } from "../constant/roles.js";
import validateQuery from "../middlewares/validateQuery.js";
import { newsQuerySchema } from "../libs/schema/news.schema.js";

const router = express.Router();

router.post("/", auth, roleBasedAuth(ROLE_ADMIN), newsController.createNews);

router.get(
  "/",
  validateQuery(newsQuerySchema),
  newsController.getAllNews
);

router.get(
  "/category/:categoryId",
  validateQuery(newsQuerySchema),
  newsController.getNewsByCategory
);

export default router;