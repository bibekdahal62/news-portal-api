import User from "../models/User.js";
import bcrypt from "bcrypt";

const createUser = async (data) => {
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

const updateAuthUserPassword = async (id, data) => {
  const user = await User.findById(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  if (data.currentPassword === data.newPassword) {
    const error = new Error(
      "New password cannot be the same as the current password",
    );
    error.statusCode = 400;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(
    data.currentPassword,
    user.password,
  );

  if (!isPasswordValid) {
    const error = new Error("Current password is incorrect");
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.newPassword, 10);

  await User.findByIdAndUpdate(user.id, { password: hashedPassword });

  return {
    message: "Password updated successfully..",
  };
};

export default {
  createUser,
  updateAuthUserPassword,
};
