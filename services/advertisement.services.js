import Advertisement from "../models/Advertisement.js";
import fileUploader from "../utils/fileUploader.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

const now = new Date();

export const getActiveByPlacement = async () => {
  const placements = ["header", "sidebar", "between-articles", "footer"];
  const result = {};
  await Promise.all(
    placements.map(async (placement) => {
      const ads = await Advertisement.find({
        placement,
        isActive: true,
        startDate: { $lte: now },
        endDate: { $gte: now },
      }).sort({ displayOrder: 1, createdAt: -1 });
      result[placement] = ads;
    })
  );
  return result;
};

export const getAll = async (query) => {
  const filter = {};
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { destinationUrl: { $regex: query.search, $options: "i" } },
    ];
  }
  if (query.placement) filter.placement = query.placement;
  if (query.isActive !== undefined) filter.isActive = query.isActive;

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0,
  });

  const sortOrder = {
    [query.sort || "displayOrder"]: query.order === "desc" ? -1 : 1,
  };

  const [ads, total] = await Promise.all([
    Advertisement.find(filter).sort(sortOrder).skip(skip).limit(limit),
    Advertisement.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: ads, meta };
};

export const getById = async (id) => {
  const ad = await Advertisement.findById(id);
  if (!ad) throw new AppError("Advertisement not found.", 404);
  return ad;
};

export const create = async (data, file) => {
  if (!file) {
    throw new AppError("Advertisement image is required.", 400);
  }

  if (new Date(data.endDate) <= new Date(data.startDate)) {
    throw new AppError("End date must be after start date.", 400);
  }

  const uploaded = await fileUploader.uploadFiles([file]);
  const ad = await Advertisement.create({
    ...data,
    image: {
      url: uploaded[0].url,
      publicId: uploaded[0].publicId,
    },
    startDate: new Date(data.startDate),
    endDate: new Date(data.endDate),
  });
  return ad;
};

export const update = async (id, data, file) => {
  const ad = await Advertisement.findById(id);
  if (!ad) throw new AppError("Advertisement not found.", 404);

  if (file) {
    if (ad.image && ad.image.publicId) {
      await fileUploader.deleteFile(ad.image.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([file]);
    ad.image = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  const startDate = data.startDate ? new Date(data.startDate) : ad.startDate;
  const endDate = data.endDate ? new Date(data.endDate) : ad.endDate;
  if (endDate <= startDate) {
    throw new AppError("End date must be after start date.", 400);
  }

  Object.assign(ad, data);
  ad.startDate = startDate;
  ad.endDate = endDate;
  await ad.save();
  return ad;
};

export const remove = async (id) => {
  const ad = await Advertisement.findById(id);
  if (!ad) throw new AppError("Advertisement not found.", 404);

  if (ad.image && ad.image.publicId) {
    await fileUploader.deleteFile(ad.image.publicId);
  }

  await Advertisement.findByIdAndDelete(id);
  return { message: "Advertisement deleted successfully." };
};

export const toggle = async (id) => {
  const ad = await Advertisement.findById(id);
  if (!ad) throw new AppError("Advertisement not found.", 404);
  ad.isActive = !ad.isActive;
  await ad.save();
  return ad;
};

export default {
  getActiveByPlacement,
  getAll,
  getById,
  create,
  update,
  remove,
  toggle,
};
