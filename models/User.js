import mongoose from "mongoose";
import { emailRegex, phoneRegex } from "../constant/regex.js";
import { ROLE_ADMIN, ROLE_USER } from "../constant/roles.js";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: function (value) {
        return emailRegex.test(value);
      },
      message: "Please enter a valid email",
    },
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    validate: {
      validator: function (value) {
        return phoneRegex.test(value);
      },
      message: "Please enter a valid phone number",
    },
  },
  roles: {
    type: [String],
    enum: [ROLE_USER, ROLE_ADMIN],
    default: [ROLE_USER],
  },
  address: {
    city: {
      type: String,
      required: true,
    },
    province: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      default: "Nepal",
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

export default mongoose.model("User", userSchema);
