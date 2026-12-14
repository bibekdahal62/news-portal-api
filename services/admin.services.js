import Admin from "../models/Admin.js";
import RevokedToken from "../models/RevokedToken.js";
import jwt from "../utils/jwt.js";
import crypto from "crypto";
import bcrypt from "bcrypt";
import AppError from "../utils/AppError.js";

/**
 * Admin authentication & password management service.
 * Only one admin account is supported.
 * Passwords are explicitly hashed/compared in the service layer
 * (no reliance on model middleware to avoid double-hashing).
 */

export const login = async ({ email, password }) => {
  const admin = await Admin.findOne({ email }).select("+password");
  if (!admin) {
    throw new AppError("Invalid email or password.", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password.", 401);
  }

  if (!admin.isActive) {
    throw new AppError("Admin account is inactive.", 403);
  }

  const accessToken = jwt.getAccessToken({ id: admin._id });

  return {
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      isActive: admin.isActive,
    },
    accessToken,
  };
};

export const register = async ({ name, email, password }) => {
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    throw new AppError("An admin account already exists.", 409);
  }

  const totalAdmins = await Admin.countDocuments({});
  if (totalAdmins > 0) {
    throw new AppError("Only one admin account is allowed.", 403);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await Admin.create({ name, email, password: hashedPassword });

  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    isActive: admin.isActive,
  };
};

export const logout = async (token) => {
  if (!token) return;
  const decoded = jwt.verifyToken(token);
  await RevokedToken.create({
    token,
    expiresAt: new Date(decoded.exp * 1000),
  });
};

export const me = async (adminId) => {
  const admin = await Admin.findById(adminId).select("-password");
  if (!admin) {
    throw new AppError("Admin not found.", 404);
  }
  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    isActive: admin.isActive,
  };
};

export const forgotPassword = async ({ email }) => {
  const admin = await Admin.findOne({ email });
  if (!admin) {
    // Do not reveal whether email exists
    return { message: "If an account exists, a reset link has been sent." };
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  const resetPasswordExpire = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  admin.resetPasswordToken = resetPasswordToken;
  admin.resetPasswordExpire = resetPasswordExpire;
  await admin.save({ validateBeforeSave: false });

  // NOTE: In production, send resetToken via email. Here we return it so the
  // flow can be tested end-to-end without an email provider.
  return {
    message: "Password reset token generated.",
    resetToken, // remove in production; email this instead
    adminId: admin._id,
  };
};

export const resetPassword = async ({ token, password }) => {
  const resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");

  const admin = await Admin.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!admin) {
    throw new AppError("Invalid or expired reset token.", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  admin.password = hashedPassword;
  admin.resetPasswordToken = undefined;
  admin.resetPasswordExpire = undefined;
  await admin.save();

  return { message: "Password reset successful. You can now log in." };
};

export const changePassword = async (adminId, { currentPassword, newPassword }) => {
  const admin = await Admin.findById(adminId).select("+password");
  if (!admin) {
    throw new AppError("Admin not found.", 404);
  }

  const isPasswordValid = await bcrypt.compare(currentPassword, admin.password);
  if (!isPasswordValid) {
    throw new AppError("Current password is incorrect.", 400);
  }

  if (currentPassword === newPassword) {
    throw new AppError("New password cannot be the same as the current password.", 400);
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  admin.password = hashedPassword;
  await admin.save();

  return { message: "Password changed successfully." };
};

export default {
  login,
  register,
  logout,
  me,
  forgotPassword,
  resetPassword,
  changePassword,
};
