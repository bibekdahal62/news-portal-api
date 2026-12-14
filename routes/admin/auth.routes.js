import express from "express";
import * as authController from "../../controllers/admin.auth.controllers.js";
import validate from "../../middlewares/validator.js";
import {
  adminLoginSchema,
  adminForgotPasswordSchema,
  adminResetPasswordSchema,
  adminChangePasswordSchema,
  adminRegisterSchema,
} from "../../libs/schema/admin.auth.schema.js";
import auth from "../../middlewares/auth.js";

const router = express.Router();

router.post("/login", validate(adminLoginSchema), authController.login);
router.post("/register", validate(adminRegisterSchema), authController.register);
router.post("/logout", auth, authController.logout);
router.get("/me", auth, authController.me);
router.post("/forgot-password", validate(adminForgotPasswordSchema), authController.forgotPassword);
router.post("/reset-password", validate(adminResetPasswordSchema), authController.resetPassword);
router.patch("/change-password", auth, validate(adminChangePasswordSchema), authController.changePassword);

export default router;
