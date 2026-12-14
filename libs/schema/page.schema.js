import { z } from "zod";

export const pageCreateSchema = z.object({
  pageKey: z.string().trim().min(1).max(50).regex(/^[a-z0-9-]+$/, "Page key must be lowercase alphanumeric with hyphens"),
  title: z.string().trim().min(1, "Title is required").max(150),
  content: z.string().trim().min(1, "Content is required"),
  status: z.enum(["draft", "published"]).optional(),
});

export const pageUpdateSchema = z.object({
  title: z.string().trim().min(1).max(150).optional(),
  content: z.string().trim().min(1).optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const pageQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  status: z.enum(["draft", "published"]).optional(),
  search: z.string().trim().optional(),
});
