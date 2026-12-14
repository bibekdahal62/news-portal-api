import { z } from "zod";

const placementEnum = z.enum(["header", "sidebar", "between-articles", "footer"]);

export const advertisementCreateSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100),
  destinationUrl: z.string().trim().url("Invalid destination URL"),
  placement: placementEnum,
  startDate: z.string().trim().datetime({ offset: true }).or(z.string().trim()),
  endDate: z.string().trim().datetime({ offset: true }).or(z.string().trim()),
  isActive: z.coerce.boolean().optional(),
  displayOrder: z.coerce.number().int().nonnegative().optional(),
});

export const advertisementUpdateSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  destinationUrl: z.string().trim().url("Invalid destination URL").optional(),
  placement: placementEnum.optional(),
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  isActive: z.coerce.boolean().optional(),
  displayOrder: z.coerce.number().int().nonnegative().optional(),
}).refine((data) => {
  if (data.startDate && data.endDate && new Date(data.endDate) < new Date(data.startDate)) {
    return false;
  }
  return true;
}, { message: "End date must be after start date", path: ["endDate"] });

export const advertisementQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().trim().optional(),
  placement: placementEnum.optional(),
  isActive: z.coerce.boolean().optional(),
  sort: z.enum(["displayOrder", "createdAt", "startDate"]).default("displayOrder"),
  order: z.enum(["asc", "desc"]).default("asc"),
});
