import { z } from "zod";
import { userSchema } from "./user.schema.js";

const loginSchema = z.object({
  email: z.email().trim(),
  password: z.string().min(6, "Password must be at least 6 characters long.."),
});

const registerSchema = userSchema;

export { loginSchema, registerSchema };
