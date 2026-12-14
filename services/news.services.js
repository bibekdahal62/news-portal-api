import News from "../models/News.js";
import Category from "../models/Category.js";
import Admin from "../models/Admin.js";
import fileUploader from "../utils/fileUploader.js";
import {
  generateSlug,
  makeUniqueSlug,
} from "../utils/slug.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

const PUBLIC_FILTER = { status: "published", isActive: true };

/**
 * Create news (admin). Uploads featured image to Cloudinary.
 */
export const createNews = async (data, file, authorId) => {
  if (!file) {
    throw new AppError("Featured image is required.", 400);
  }

  const category = await Category.findById(data.category);
  if (!category) {
    const categoryBySlug = await Category.findOne({ slug: data.category });
    if (!categoryBySlug) {
      throw new AppError("Category does not exist.", 400);
    }
    data.category = categoryBySlug._id;
  } else {
    data.category = category._id;
  }

  const author = await Admin.findById(authorId);
  if (!author) {
    throw new AppError("Author not found.", 400);
  }

  const uploaded = await fileUploader.uploadFiles([file]);
  const image = {
    url: uploaded[0].url,
    publicId: uploaded[0].publicId,
  };

  let slug = generateSlug(data.title);
  slug = await makeUniqueSlug(News, slug);

  const newsData = {
    ...data,
    image,
    slug,
    author: authorId,
    status: data.status || "draft",
    publishedAt: data.status === "published" ? new Date() : null,
  };

  const news = await News.create(newsData);
  return news;
};

/**
 * Get news list with pagination, search, filter, sort.
 * public: true -> only published/active content
 */
export const getAllNews = async (query, options = {}) => {
  const { public: isPublic = false } = options;

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0, // will be overwritten
  });

  const filter = { ...PUBLIC_FILTER };
  if (!isPublic) {
    // admin: allow filtering by status
    if (query.status) filter.status = query.status;
    else delete filter.status; // admin sees all by default
    filter.isActive = true;
  }

  if (query.category) {
    const categoryConditions = [{ slug: query.category }];
    if (typeof query.category === "string" && query.category.length === 24) {
      categoryConditions.push({ _id: query.category });
    }
    const category = await Category.findOne({ $or: categoryConditions });
    if (!category) {
      throw new AppError("Category not found.", 404);
    }
    filter.category = category._id;
  }

  if (isPublic) {
    if (query.isFeatured === true) filter.isFeatured = true;
    if (query.isBreaking === true) filter.isBreaking = true;
  } else {
    if (query.isFeatured !== undefined) filter.isFeatured = query.isFeatured;
    if (query.isBreaking !== undefined) filter.isBreaking = query.isBreaking;
  }

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  let sortCriteria = { publishedAt: -1, createdAt: -1 };
  if (query.sort === "oldest") sortCriteria = { publishedAt: 1, createdAt: 1 };
  else if (query.sort === "popular") sortCriteria = { viewCount: -1, publishedAt: -1 };

  const [newsList, total] = await Promise.all([
    News.find(filter)
      .populate("category", "name slug")
      .populate("author", "name email")
      .sort(sortCriteria)
      .skip(skip)
      .limit(limit),
    News.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: newsList, meta };
};

/**
 * Get published news detail by slug (public).
 */
export const getNewsBySlug = async (slug) => {
  const news = await News.findOne({ ...PUBLIC_FILTER, slug })
    .populate("category", "name slug")
    .populate("author", "name email");
  if (!news) {
    throw new AppError("News not found.", 404);
  }
  return news;
};

/**
 * Get news by id (admin).
 */
export const getNewsById = async (id) => {
  const news = await News.findById(id)
    .populate("category", "name slug")
    .populate("author", "name email");
  if (!news) {
    throw new AppError("News not found.", 404);
  }
  return news;
};

/**
 * Update news (admin). Handles image replacement & cleanup.
 */
export const updateNews = async (id, data, file) => {
  const news = await News.findById(id);
  if (!news) {
    throw new AppError("News not found.", 404);
  }

  if (data.category) {
    const category = await Category.findById(data.category);
    if (!category) {
      const categoryBySlug = await Category.findOne({ slug: data.category });
      if (!categoryBySlug) {
        throw new AppError("Category does not exist.", 400);
      }
      data.category = categoryBySlug._id;
    } else {
      data.category = category._id;
    }
  }

  if (file) {
    // delete old image from storage
    if (news.image && news.image.publicId) {
      await fileUploader.deleteFile(news.image.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([file]);
    news.image = {
      url: uploaded[0].url,
      publicId: uploaded[0].publicId,
    };
  }

  if (data.title && data.title !== news.title) {
    news.slug = await makeUniqueSlug(News, generateSlug(data.title), {
      excludeId: news._id,
    });
  }

  const publishStatusChanged =
    data.status !== undefined && data.status !== news.status;

  Object.assign(news, data);

  if (publishStatusChanged) {
    news.publishedAt = data.status === "published" ? new Date() : null;
  }

  await news.save();
  return news;
};

/**
 * Delete news (admin) + cleanup featured image from storage.
 */
export const deleteNews = async (id) => {
  const news = await News.findById(id);
  if (!news) {
    throw new AppError("News not found.", 404);
  }

  if (news.image && news.image.publicId) {
    await fileUploader.deleteFile(news.image.publicId);
  }

  await News.findByIdAndDelete(id);
  return { message: "News deleted successfully." };
};

export const publishNews = async (id) => {
  const news = await News.findById(id);
  if (!news) throw new AppError("News not found.", 404);
  news.status = "published";
  news.publishedAt = new Date();
  await news.save();
  return news;
};

export const unpublishNews = async (id) => {
  const news = await News.findById(id);
  if (!news) throw new AppError("News not found.", 404);
  news.status = "draft";
  news.publishedAt = null;
  await news.save();
  return news;
};

export const getFeaturedNews = async (limit = 6) => {
  return News.find({ ...PUBLIC_FILTER, isFeatured: true })
    .populate("category", "name slug")
    .sort({ publishedAt: -1 })
    .limit(limit);
};

export const getBreakingNews = async (limit = 6) => {
  return News.find({ ...PUBLIC_FILTER, isBreaking: true })
    .populate("category", "name slug")
    .sort({ publishedAt: -1 })
    .limit(limit);
};

export const getLatestNews = async (limit = 10) => {
  return News.find(PUBLIC_FILTER)
    .populate("category", "name slug")
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit);
};

export const getPopularNews = async (limit = 10) => {
  return News.find(PUBLIC_FILTER)
    .populate("category", "name slug")
    .sort({ viewCount: -1, publishedAt: -1 })
    .limit(limit);
};

/**
 * Related news: same category or shared tags, excluding current news.
 */
export const getRelatedNews = async (newsId, limit = 5) => {
  const news = await News.findById(newsId);
  if (!news) throw new AppError("News not found.", 404);

  const orConditions = [];
  if (news.category) orConditions.push({ category: news.category });
  if (news.tags && news.tags.length > 0) {
    orConditions.push({ tags: { $in: news.tags } });
  }

  if (orConditions.length === 0) return [];

  return News.find({
    ...PUBLIC_FILTER,
    _id: { $ne: newsId },
    $or: orConditions,
  })
    .populate("category", "name slug")
    .sort({ publishedAt: -1 })
    .limit(limit);
};

export const incrementViewCount = async (id) => {
  await News.findByIdAndUpdate(id, { $inc: { viewCount: 1 } });
};
