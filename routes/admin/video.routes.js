import express from "express";
import * as videoController from "../../controllers/video.controllers.js";
import auth from "../../middlewares/auth.js";
import { singleImage, handleMulterError } from "../../middlewares/upload.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { videoCreateSchema, videoUpdateSchema, videoQuerySchema } from "../../libs/schema/video.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(videoQuerySchema), videoController.getAll);
router.post("/", auth, singleImage("thumbnail"), handleMulterError, validate(videoCreateSchema), videoController.createVideo);
router.get("/:slug", auth, videoController.getBySlug);
router.put("/:id", auth, singleImage("thumbnail"), handleMulterError, validate(videoUpdateSchema), videoController.update);
router.delete("/:id", auth, videoController.remove);
router.patch("/:id/publish", auth, videoController.publish);
router.patch("/:id/unpublish", auth, videoController.unpublish);

export default router;
