import express from "express";
import * as contactController from "../../controllers/contact.controllers.js";
import auth from "../../middlewares/auth.js";
import validateQuery from "../../middlewares/validateQuery.js";
import { contactQuerySchema } from "../../libs/schema/contact.schema.js";

const router = express.Router();

router.get("/", auth, validateQuery(contactQuerySchema), contactController.getAll);
router.get("/:id", auth, contactController.getById);
router.patch("/:id/read", auth, contactController.markRead);
router.delete("/:id", auth, contactController.remove);

export default router;
