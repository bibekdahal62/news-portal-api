import * as newsService from "../services/news.services.js";
import categoryService from "../services/category.services.js";
import { sendSuccess } from "../utils/response.js";

export const getHome = async (req, res, next) => {
  try {
    const [breaking, featured, latest, popular, categories] =
      await Promise.all([
        newsService.getBreakingNews(6),
        newsService.getFeaturedNews(6),
        newsService.getLatestNews(6),
        newsService.getPopularNews(6),
        categoryService.getAllCategories({}, { public: true }),
      ]);

    const categoryNews = await Promise.all(
      (categories.data || categories).slice(0, 6).map(async (cat) => {
        const news = await newsService.getAllNews(
          { category: cat.slug, limit: 5 },
          { public: true }
        );
        return { category: cat, news: news.data };
      })
    );

    return sendSuccess(res, {
      message: "Homepage content",
      data: {
        breaking,
        featured,
        latest,
        popular,
        categoryNews,
      },
    });
  } catch (error) {
    next(error);
  }
};
