import { z } from "zod";

export const settingUpdateSchema = z.object({
  siteName: z.string().trim().max(100).optional(),
  siteDescription: z.string().trim().max(500).optional(),
  contactPhone: z.string().trim().max(30).optional(),
  contactEmail: z.string().trim().email("Invalid email format").optional(),
  address: z.string().trim().max(500).optional(),
  socialLinks: z
    .object({
      facebook: z.string().trim().url("Invalid Facebook URL").optional().or(z.literal("")),
      twitter: z.string().trim().url("Invalid Twitter URL").optional().or(z.literal("")),
      instagram: z.string().trim().url("Invalid Instagram URL").optional().or(z.literal("")),
      youtube: z.string().trim().url("Invalid YouTube URL").optional().or(z.literal("")),
    })
    .optional(),
});
