import adminService from "../services/admin.services.js";
import jwt from "../utils/jwt.js";
import { sendSuccess } from "../utils/response.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

export const login = async (req, res, next) => {
  try {
    const { admin, accessToken } = await adminService.login(req.body);

    res.cookie("token", accessToken, cookieOptions);

    return sendSuccess(res, {
      message: "Login successful",
      data: { admin, accessToken },
    });
  } catch (error) {
    next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const admin = await adminService.register(req.body);
    return sendSuccess(res, {
      statusCode: 201,
      message: "Admin registered successfully",
      data: admin,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const token = jwt.extractToken(req);
    if (token) {
      await adminService.logout(token);
    }
    res.clearCookie("token");
    return sendSuccess(res, { message: "Logout successful" });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res, next) => {
  try {
    const admin = await adminService.me(req.admin.id);
    return sendSuccess(res, { message: "Admin profile", data: admin });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const result = await adminService.forgotPassword(req.body);
    return sendSuccess(res, result);
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const result = await adminService.resetPassword(req.body);
    return sendSuccess(res, { message: result.message });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const result = await adminService.changePassword(req.admin.id, req.body);
    return sendSuccess(res, result);
  } catch (error) {
    next(error);
  }
};
