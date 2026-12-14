import AppError from "../utils/AppError.js";
import { sendError } from "../utils/response.js";

/**
 * Centralized error handling middleware.
 * Never exposes stack traces or internal details in production.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors = null;

  // Validation errors from Zod (already flattened) arrive as plain errors
  // with statusCode 400 and a `issues`/`formatted` shape; pass them through.
  if (err.name === "ZodError") {
    statusCode = 400;
    message = "Validation error";
    errors = err.issues || err;
  }

  // CastError / invalid ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource id";
  }

  // Duplicate key (unique constraint)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `${field} already exists`;
  }

  const isProduction = process.env.NODE_ENV === "production";

  const responseMessage =
    isProduction && statusCode === 500 ? "Internal Server Error" : message;

  const response = {
    success: false,
    message: responseMessage,
  };
  if (errors) response.errors = errors;
  if (!isProduction) response.stack = err.stack;

  return res.status(statusCode).json(response);
};

export default errorHandler;
