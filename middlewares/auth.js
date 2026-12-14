import jwt from "../utils/jwt.js";
import RevokedToken from "../models/RevokedToken.js";
import Admin from "../models/Admin.js";
import AppError from "../utils/AppError.js";

/**
 * Protect admin routes.
 * Accepts JWT from httpOnly cookie (`token`) or `Authorization: Bearer <token>` header.
 * Revoked tokens are rejected. Sets req.admin with the authenticated admin.
 */
const auth = async (req, res, next) => {
  try {
    const token = jwt.extractToken(req);

    if (!token) {
      return next(new AppError("Authentication required. Please log in.", 401));
    }

    const revoked = await RevokedToken.findOne({ token });
    if (revoked) {
      return next(new AppError("Token has been revoked. Please log in again.", 401));
    }

    const decoded = jwt.verifyToken(token);
    const admin = await Admin.findById(decoded.id).select("-password");

    if (!admin) {
      return next(new AppError("Admin account not found.", 401));
    }
    if (!admin.isActive) {
      return next(new AppError("Admin account is inactive.", 403));
    }

    req.admin = admin;
    return next();
  } catch (error) {
    return next(new AppError(error.message || "Authentication failed.", 401));
  }
};

export default auth;
