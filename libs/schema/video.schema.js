import { z } from "zod";

export const videoCreateSchema = z.object({
  youtubeUrl: z.string().trim().min(1, "YouTube URL is required"),
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().max(1000).optional(),
  category: z.string().optional().nullable(),
  publishDate: z.string().trim().optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const videoUpdateSchema = z.object({
  youtubeUrl: z.string().trim().optional(),
  title: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().max(1000).optional(),
  category: z.string().optional().nullable(),
  publishDate: z.string().trim().optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const videoQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  category: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
  search: z.string().trim().optional(),
  sort: z.enum(["publishDate", "createdAt"]).default("publishDate"),
  order: z.enum(["asc", "desc"]).default("desc"),
});
