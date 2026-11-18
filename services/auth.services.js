import User from "../models/User.js";
import RevokedToken from "../models/RevokedToken.js";
import bcrypt from "bcrypt";

const login = async (data) => {
  const user = await User.findOne({ email: data.email });

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordValid) {
    const error = new Error("Invalid password..");
    error.statusCode = 400;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error(
      "User account is inactive. Please contact support.",
    );
    error.statusCode = 403;
    throw error;
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    roles: user.roles,
    createdAt: user.createdAt,
  };
};

const register = async (data) => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    phone: data.phone,
    address: {
      city: data.address.city,
      province: data.address.province,
      country: data.address.country,
    },
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    roles: user.roles,
    createdAt: user.createdAt,
    isActive: user.isActive,
  };
};

const logout = async (decoded, token) => {
  await RevokedToken.create({
    token,
    expiresAt: new Date(decoded.exp * 1000),
  });
};

export default {
  login,
  register,
  logout,
};
