import { z } from "zod";
import { emailRegex, passwordRegex, phoneRegex } from "../../constant/regex.js";

const addressSchema = z.object({
  city: z.string().trim(),
  province: z.string().trim(),
  country: z.string().trim().optional(),
});

const userSchema = z.object({
  name: z.string().trim(),
  email: z.email().trim().regex(emailRegex, "Invalid email format.."),
  password: z.string().trim().regex(passwordRegex),
  phone: z
    .string()
    .regex(phoneRegex, "Phone number must be 10 digits..")
    .optional(),
  address: addressSchema,
  roles: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

const updatePasswordSChema = z.object({
  currentPassword: z.string().trim(),
  newPassword: z.string().trim().regex(passwordRegex),
});

export { userSchema, addressSchema, updatePasswordSChema };
