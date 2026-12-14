import express from "express";
import * as pageController from "../../controllers/page.controllers.js";

const router = express.Router();
router.get("/:slug", pageController.getBySlug);
export default router;
