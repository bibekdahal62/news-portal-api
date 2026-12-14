/**
 * Consistent API response helpers.
 *
 * Success format:
 *   { success: true, message, data, meta? }
 *
 * Error format (handled by centralized error handler):
 *   { success: false, message, errors? }
 */

export const sendSuccess = (res, { statusCode = 200, message = "Success", data = null, meta = null } = {}) => {
  const body = {
    success: true,
    message,
  };
  if (data !== null) body.data = data;
  if (meta !== null) body.meta = meta;
  return res.status(statusCode).json(body);
};

export const sendError = (res, { statusCode = 500, message = "Internal Server Error", errors = null } = {}) => {
  const body = {
    success: false,
    message,
  };
  if (errors !== null) body.errors = errors;
  return res.status(statusCode).json(body);
};
