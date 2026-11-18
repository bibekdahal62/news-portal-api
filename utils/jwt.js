import config from "../config/config.js";
import jwt from "jsonwebtoken";

const getToken = (data) => {
  const token = jwt.sign(data, config.jwtSecret, {
    expiresIn: "1d",
  });

  return token;
};

const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return decoded;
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

export default {
  getToken,
  verifyToken,
};
