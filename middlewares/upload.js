import multer from "multer";
import config from "../config/config.js";
import AppError from "../utils/AppError.js";

const storage = multer.memoryStorage();

const allowedImageMimes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const fileFilter = (req, file, cb) => {
  if (allowedImageMimes.includes(file.mimetype)) {
    return cb(null, true);
  }
  cb(new AppError("Only image files (jpg, png, webp, gif) are allowed", 400), false);
};

const limits = {
  fileSize: config.upload.maxFileSize, // bytes
  files: config.upload.maxImageCount,
};

export const multerUpload = multer({ storage, fileFilter, limits });

/**
 * Single image upload middleware for the given field name.
 */
export const singleImage = (fieldName = "image") =>
  multerUpload.single(fieldName);

/**
 * Multiple images upload middleware for the given field name.
 */
export const multipleImages = (fieldName = "images", maxCount = config.upload.maxImageCount) =>
  multerUpload.array(fieldName, maxCount);

/**
 * Wrap multer errors into AppError so the centralized error handler can
 * return a consistent JSON response.
 */
export const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    let message = "File upload error";
    if (err.code === "LIMIT_FILE_SIZE") message = "File size too large";
    else if (err.code === "LIMIT_FILE_COUNT") message = "Too many files";
    else if (err.code === "LIMIT_UNEXPECTED_FILE") message = "Unexpected file field";
    return next(new AppError(message, 400));
  }
  if (err instanceof AppError) return next(err);
  next(err);
};
