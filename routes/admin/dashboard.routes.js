import express from "express";
import { getStats } from "../../controllers/dashboard.controllers.js";
import auth from "../../middlewares/auth.js";

const router = express.Router();
router.get("/", auth, getStats);
export default router;
