import config from "../config/config.js";
import jwt from "jsonwebtoken";

const signToken = (payload, secret, expiresIn) =>
  jwt.sign(payload, secret, { expiresIn });

const getAccessToken = (data) =>
  signToken(data, config.jwtSecret, config.jwtExpiresIn);

const getRefreshToken = (data) =>
  signToken(data, config.jwtRefreshSecret, config.jwtRefreshExpiresIn);

const verifyToken = (token, secret = config.jwtSecret) => {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new Error("Your session has expired. Please log in again.");
    }
    if (error.name === "JsonWebTokenError") {
      throw new Error("Invalid authentication token.");
    }
    throw error;
  }
};

const verifyRefreshToken = (token) => verifyToken(token, config.jwtRefreshSecret);

/**
 * Extract token from Authorization Bearer header or httpOnly cookie.
 */
const extractToken = (req) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    return req.headers.authorization.split(" ")[1];
  }
  return req.cookies && req.cookies.token ? req.cookies.token : null;
};

export default {
  getAccessToken,
  getRefreshToken,
  verifyToken,
  verifyRefreshToken,
  extractToken,
};
