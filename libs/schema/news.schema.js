import { z } from "zod";

export const newsCreateSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  summary: z.string().trim().min(1, "Summary is required").max(400),
  content: z.string().trim().min(1, "Content is required"),
  category: z.string().trim().min(1, "Category is required"),
  tags: z.array(z.string().trim()).optional(),
  status: z.enum(["draft", "published"]).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isBreaking: z.coerce.boolean().optional(),
  publishedAt: z.string().trim().optional(),
});

export const newsUpdateSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  summary: z.string().trim().min(1).max(400).optional(),
  content: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1).optional(),
  tags: z.array(z.string().trim()).optional(),
  status: z.enum(["draft", "published"]).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isBreaking: z.coerce.boolean().optional(),
  publishedAt: z.string().trim().optional(),
});

export const newsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  category: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
  isFeatured: z.coerce.boolean().optional(),
  isBreaking: z.coerce.boolean().optional(),
  sort: z.enum(["newest", "oldest", "popular"]).default("newest"),
  search: z.string().trim().optional(),
});

export const newsIdParamSchema = z.object({
  id: z.string().min(1, "News id is required"),
});
