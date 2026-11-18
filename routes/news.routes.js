import express from "express";
import newsController from "../controllers/news.controllers.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ROLE_ADMIN } from "../constant/roles.js";

const router = express.Router();

router.post("/", auth, roleBasedAuth(ROLE_ADMIN), newsController.createNews);

export default router;