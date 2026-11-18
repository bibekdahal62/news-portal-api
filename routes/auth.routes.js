import express from "express";
import authController from "../controllers/auth.controllers.js";
import validate from "../middlewares/validator.js";
import { loginSchema, registerSchema } from "../libs/schema/auth.schema.js";

import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", validate(loginSchema), authController.login); // should be post but for example get is used..

router.post("/register", validate(registerSchema), authController.register);

router.post("/logout", auth, authController.logout);

export default router;
