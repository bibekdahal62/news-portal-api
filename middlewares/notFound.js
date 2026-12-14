import AppError from "../utils/AppError.js";

/**
 * 404 not-found route handler.
 */
const notFound = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
};

export default notFound;
