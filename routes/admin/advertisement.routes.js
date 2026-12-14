import express from "express";
import * as adController from "../../controllers/advertisement.controllers.js";
import auth from "../../middlewares/auth.js";
import { singleImage, handleMulterError } from "../../middlewares/upload.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import {
  advertisementCreateSchema,
  advertisementUpdateSchema,
  advertisementQuerySchema,
} from "../../libs/schema/advertisement.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(advertisementQuerySchema), adController.getAll);
router.post("/", auth, singleImage("image"), handleMulterError, validate(advertisementCreateSchema), adController.create);
router.get("/:id", auth, adController.getById);
router.put("/:id", auth, singleImage("image"), handleMulterError, validate(advertisementUpdateSchema), adController.update);
router.delete("/:id", auth, adController.remove);
router.patch("/:id/toggle", auth, adController.toggle);

export default router;
