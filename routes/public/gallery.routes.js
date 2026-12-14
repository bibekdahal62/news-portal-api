import express from "express";
import * as galleryController from "../../controllers/gallery.controllers.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { galleryQuerySchema } from "../../libs/schema/gallery.schema.js";

const router = express.Router();
router.get("/", validateQuery(galleryQuerySchema), galleryController.getAll);
router.get("/:slug", galleryController.getAlbumBySlug);
export default router;
