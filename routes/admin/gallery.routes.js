import express from "express";
import * as galleryController from "../../controllers/gallery.controllers.js";
import auth from "../../middlewares/auth.js";
import { singleImage, multipleImages, handleMulterError } from "../../middlewares/upload.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { galleryCreateSchema, galleryUpdateSchema, galleryQuerySchema, galleryImageSchema } from "../../libs/schema/gallery.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(galleryQuerySchema), galleryController.getAll);
router.post("/", auth, singleImage("coverImage"), handleMulterError, validate(galleryCreateSchema), galleryController.createAlbum);
router.get("/:id", auth, galleryController.getAlbumById);
router.put("/:id", auth, singleImage("coverImage"), handleMulterError, validate(galleryUpdateSchema), galleryController.updateAlbum);
router.delete("/:id", auth, galleryController.removeAlbum);
router.patch("/:id/publish", auth, galleryController.publish);
router.patch("/:id/unpublish", auth, galleryController.unpublish);

// Images
router.post("/:id/images", auth, multipleImages("images", 5), handleMulterError, galleryController.uploadImages);
router.patch("/:id/images/:imageId", auth, validate(galleryImageSchema), galleryController.updateImage);
router.delete("/:id/images/:imageId", auth, galleryController.removeImage);
router.patch("/:id/images/:imageId/cover", auth, galleryController.setCover);

export default router;
