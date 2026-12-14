import express from "express";
import * as categoryController from "../../controllers/category.controllers.js";
import auth from "../../middlewares/auth.js";
import validate from "../../middlewares/validator.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { categoryCreateSchema, categoryUpdateSchema, categoryQuerySchema } from "../../libs/schema/category.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(categoryQuerySchema), categoryController.getAllAdmin);
router.post("/", auth, validate(categoryCreateSchema), categoryController.create);
router.get("/:id", auth, categoryController.getById);
router.put("/:id", auth, validate(categoryUpdateSchema), categoryController.update);
router.delete("/:id", auth, categoryController.remove);
router.post("/reorder", auth, categoryController.reorder);
router.patch("/:id/toggle", auth, categoryController.toggle);
router.get("/:slug", auth, categoryController.getBySlug);

export default router;
