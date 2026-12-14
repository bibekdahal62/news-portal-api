import { z } from "zod";

export const galleryCreateSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150),
  description: z.string().trim().max(500).optional(),
  publishDate: z.string().trim().optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const galleryUpdateSchema = z.object({
  title: z.string().trim().min(1).max(150).optional(),
  description: z.string().trim().max(500).optional(),
  publishDate: z.string().trim().optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const galleryImageSchema = z.object({
  caption: z.string().trim().max(200).optional(),
  order: z.coerce.number().int().nonnegative().optional(),
});

export const galleryQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  status: z.enum(["draft", "published"]).optional(),
  search: z.string().trim().optional(),
  sort: z.enum(["publishDate", "createdAt"]).default("publishDate"),
  order: z.enum(["asc", "desc"]).default("desc"),
});
