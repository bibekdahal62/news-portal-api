import express from "express";
import * as settingController from "../../controllers/setting.controllers.js";

const router = express.Router();
router.get("/", settingController.getPublicSettings);
export default router;
