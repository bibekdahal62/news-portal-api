import express from "express";
import * as videoController from "../../controllers/video.controllers.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { videoQuerySchema } from "../../libs/schema/video.schema.js";

const router = express.Router();
router.get("/", validateQuery(videoQuerySchema), videoController.getAll);
router.get("/:slug", videoController.getBySlug);
export default router;
