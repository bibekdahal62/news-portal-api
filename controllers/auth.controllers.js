import authService from "../services/auth.services.js";
import jwt from "../utils/jwt.js";

const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);

    const token = jwt.getToken(user);

    res.cookie("token", token, {
      maxAge: 86400 * 1000,
      // maxAge: 5000,
      httpOnly: true,
    });

    res.cookie("example_cookie", "This is a test cookie", {
      maxAge: 86400 * 1000,
      httpOnly: true,
    });

    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    return res.status(error.statusCode || 400).json({ message: error.message });
  }
};

const register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    return res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    return res.status(error.statusCode || 400).json({ message: error.message });
  }
};

const logout = async (req, res) => {
  try {
    const token = req.cookies.token;

    const decoded = jwt.verifyToken(token);

    await authService.logout(decoded, token);

    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export default {
  login,
  register,
  logout,
};
