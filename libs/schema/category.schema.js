import { z } from "zod";

export const categoryCreateSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(50),
  description: z.string().trim().max(300).optional(),
  displayOrder: z.coerce.number().int().nonnegative().optional(),
  isActive: z.coerce.boolean().optional(),
});

export const categoryUpdateSchema = z.object({
  name: z.string().trim().min(1).max(50).optional(),
  description: z.string().trim().max(300).optional(),
  displayOrder: z.coerce.number().int().nonnegative().optional(),
  isActive: z.coerce.boolean().optional(),
});

export const categoryQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().trim().optional(),
  isActive: z.coerce.boolean().optional(),
  sort: z.enum(["name", "displayOrder", "createdAt"]).default("displayOrder"),
  order: z.enum(["asc", "desc"]).default("asc"),
});
