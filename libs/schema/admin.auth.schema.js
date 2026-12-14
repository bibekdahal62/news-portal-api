import { z } from "zod";
import { emailRegex, passwordRegex } from "../../constant/regex.js";

export const adminLoginSchema = z.object({
  email: z.string().trim().regex(emailRegex, "Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const adminForgotPasswordSchema = z.object({
  email: z.string().trim().regex(emailRegex, "Invalid email format"),
});

export const adminResetPasswordSchema = z.object({
  token: z.string().trim().min(1, "Reset token is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const adminChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
});

export const adminRegisterSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(50),
  email: z.string().trim().regex(emailRegex, "Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
