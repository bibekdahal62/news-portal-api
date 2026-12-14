import express from "express";
import * as settingController from "../../controllers/setting.controllers.js";
import auth from "../../middlewares/auth.js";
import { handleMulterError, multerUpload } from "../../middlewares/upload.js";
import validate from "../../middlewares/validator.js";
import { settingUpdateSchema } from "../../libs/schema/setting.schema.js";

const router = express.Router();

router.get("/", auth, settingController.getPublicSettings);
router.put(
  "/",
  auth,
  multerUpload.fields([{ name: "logo", maxCount: 1 }, { name: "favicon", maxCount: 1 }]),
  handleMulterError,
  validate(settingUpdateSchema),
  settingController.updateSettings
);

export default router;
