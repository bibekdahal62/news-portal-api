import StaticPage from "../models/StaticPage.js";
import { generateSlug, makeUniqueSlug } from "../utils/slug.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

const PUBLIC_FILTER = { status: "published" };

export const createPage = async (data) => {
  const existing = await StaticPage.findOne({ pageKey: data.pageKey });
  if (existing) throw new AppError("Page key already exists.", 409);

  let slug = generateSlug(data.title || data.pageKey);
  slug = await makeUniqueSlug(StaticPage, slug);

  const page = await StaticPage.create({ ...data, slug });
  return page;
};

export const getAll = async (query) => {
  const filter = {};
  if (query.status) filter.status = query.status;
  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { pageKey: { $regex: query.search, $options: "i" } },
    ];
  }

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0,
  });

  const [pages, total] = await Promise.all([
    StaticPage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    StaticPage.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: pages, meta };
};

export const getBySlug = async (slug) => {
  const page = await StaticPage.findOne({ ...PUBLIC_FILTER, slug });
  if (!page) throw new AppError("Page not found.", 404);
  return page;
};

export const getById = async (id) => {
  const page = await StaticPage.findById(id);
  if (!page) throw new AppError("Page not found.", 404);
  return page;
};

export const update = async (id, data) => {
  const page = await StaticPage.findById(id);
  if (!page) throw new AppError("Page not found.", 404);

  if (data.pageKey && data.pageKey !== page.pageKey) {
    const existing = await StaticPage.findOne({
      pageKey: data.pageKey,
      _id: { $ne: id },
    });
    if (existing) throw new AppError("Page key already exists.", 409);
    page.pageKey = data.pageKey;
  }

  if (data.title && data.title !== page.title) {
    page.slug = await makeUniqueSlug(StaticPage, generateSlug(data.title), {
      excludeId: page._id,
    });
  }

  Object.assign(page, data);
  await page.save();
  return page;
};

export const remove = async (id) => {
  const page = await StaticPage.findById(id);
  if (!page) throw new AppError("Page not found.", 404);
  await StaticPage.findByIdAndDelete(id);
  return { message: "Page deleted successfully." };
};

export const publish = async (id) => {
  const page = await StaticPage.findById(id);
  if (!page) throw new AppError("Page not found.", 404);
  page.status = "published";
  await page.save();
  return page;
};

export const unpublish = async (id) => {
  const page = await StaticPage.findById(id);
  if (!page) throw new AppError("Page not found.", 404);
  page.status = "draft";
  await page.save();
  return page;
};

export default {
  createPage,
  getAll,
  getBySlug,
  getById,
  update,
  remove,
  publish,
  unpublish,
};
