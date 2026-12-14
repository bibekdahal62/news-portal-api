import Admin from "../models/Admin.js";
import config from "../config/config.js";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const seed = async () => {
  await mongoose.connect(config.mongodbUrl);
  const existing = await Admin.findOne({});
  if (existing) {
    console.log("Admin already exists:", existing.email);
  } else {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    const admin = await Admin.create({
      name: "Admin",
      email: "admin@newsite.com",
      password: hashedPassword,
      isActive: true,
    });
    console.log("Seeded admin:", admin.email, "| password: Admin@123");
  }
  await mongoose.connection.close();
  process.exit(0);
};
seed().catch((e) => { console.error(e); process.exit(1); });
