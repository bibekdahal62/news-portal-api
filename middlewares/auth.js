import jwt from "../utils/jwt.js";
import RevokedToken from "../models/RevokedToken.js";

const auth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Authentication required..",
      });
    }

    const revoked = await RevokedToken.findOne({ token });

    if (revoked) {
      return res.status(401).json({
        message: "Token has been revoked",
      });
    }

    const data = jwt.verifyToken(token);

    req.user = data;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};

export default auth;
