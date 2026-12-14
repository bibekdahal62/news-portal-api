import express from "express";
import * as pageController from "../../controllers/page.controllers.js";
import auth from "../../middlewares/auth.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { pageCreateSchema, pageUpdateSchema, pageQuerySchema } from "../../libs/schema/page.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(pageQuerySchema), pageController.getAll);
router.post("/", auth, validate(pageCreateSchema), pageController.createPage);
router.get("/:id", auth, pageController.getById);
router.put("/:id", auth, validate(pageUpdateSchema), pageController.update);
router.delete("/:id", auth, pageController.remove);
router.patch("/:id/publish", auth, pageController.publish);
router.patch("/:id/unpublish", auth, pageController.unpublish);

export default router;
