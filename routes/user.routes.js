import express from "express";
import userController from "../controllers/user.controllers.js";

import validate from "../middlewares/validator.js";
import {
  userSchema,
  updatePasswordSChema,
} from "../libs/schema/user.schema.js";

import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";

import { ROLE_ADMIN, ROLE_USER } from "../constant/roles.js";

const router = express.Router();

// create user route with role-based authorization
router.post(
  "/create",
  auth,
  roleBasedAuth(ROLE_ADMIN),
  validate(userSchema),
  userController.createUser,
);

// update authenticated user's password route
router.put(
  "/update-password",
  auth,
  validate(updatePasswordSChema),
  userController.updateAuthUserPassword,
);

export default router;
