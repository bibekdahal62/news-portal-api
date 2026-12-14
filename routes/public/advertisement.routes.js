import express from "express";
import * as advertisementController from "../../controllers/advertisement.controllers.js";

const router = express.Router();
router.get("/", advertisementController.getActiveByPlacement);
export default router;
