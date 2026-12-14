import express from "express";
import * as homeController from "../../controllers/home.controllers.js";

const router = express.Router();
router.get("/", homeController.getHome);
export default router;
