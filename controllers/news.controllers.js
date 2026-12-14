import * as newsService from "../services/news.services.js";
import { sendSuccess } from "../utils/response.js";

export const createNews = async (req, res, next) => {
  try {
    const news = await newsService.createNews(req.body, req.file, req.admin.id);
    return sendSuccess(res, { statusCode: 201, message: "News created", data: news });
  } catch (error) {
    next(error);
  }
};

export const getAllNews = async (req, res, next) => {
  try {
    const result = await newsService.getAllNews(req.validatedQuery, { public: true });
    return sendSuccess(res, { message: "News list", data: result.data, meta: result.meta });
  } catch (error) {
    next(error);
  }
};

export const getNewsBySlug = async (req, res, next) => {
  try {
    const news = await newsService.getNewsBySlug(req.params.slug);
    await newsService.incrementViewCount(news._id);
    return sendSuccess(res, { message: "News detail", data: news });
  } catch (error) {
    next(error);
  }
};

export const getNewsById = async (req, res, next) => {
  try {
    const news = await newsService.getNewsById(req.params.id);
    return sendSuccess(res, { message: "News detail", data: news });
  } catch (error) {
    next(error);
  }
};

export const updateNews = async (req, res, next) => {
  try {
    const news = await newsService.updateNews(req.params.id, req.body, req.file);
    return sendSuccess(res, { message: "News updated", data: news });
  } catch (error) {
    next(error);
  }
};

export const deleteNews = async (req, res, next) => {
  try {
    const result = await newsService.deleteNews(req.params.id);
    return sendSuccess(res, result);
  } catch (error) {
    next(error);
  }
};

export const publishNews = async (req, res, next) => {
  try {
    const news = await newsService.publishNews(req.params.id);
    return sendSuccess(res, { message: "News published", data: news });
  } catch (error) {
    next(error);
  }
};

export const unpublishNews = async (req, res, next) => {
  try {
    const news = await newsService.unpublishNews(req.params.id);
    return sendSuccess(res, { message: "News unpublished", data: news });
  } catch (error) {
    next(error);
  }
};

export const getFeaturedNews = async (req, res, next) => {
  try {
    const data = await newsService.getFeaturedNews();
    return sendSuccess(res, { message: "Featured news", data });
  } catch (error) {
    next(error);
  }
};

export const getBreakingNews = async (req, res, next) => {
  try {
    const data = await newsService.getBreakingNews();
    return sendSuccess(res, { message: "Breaking news", data });
  } catch (error) {
    next(error);
  }
};

export const getLatestNews = async (req, res, next) => {
  try {
    const data = await newsService.getLatestNews();
    return sendSuccess(res, { message: "Latest news", data });
  } catch (error) {
    next(error);
  }
};

export const getPopularNews = async (req, res, next) => {
  try {
    const data = await newsService.getPopularNews();
    return sendSuccess(res, { message: "Popular news", data });
  } catch (error) {
    next(error);
  }
};

export const getRelatedNews = async (req, res, next) => {
  try {
    const data = await newsService.getRelatedNews(req.params.id);
    return sendSuccess(res, { message: "Related news", data });
  } catch (error) {
    next(error);
  }
};

export const getNewsByCategory = async (req, res, next) => {
  try {
    const result = await newsService.getAllNews(
      { ...req.validatedQuery, category: req.params.slug },
      { public: true }
    );
    return sendSuccess(res, { message: "News by category", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};
