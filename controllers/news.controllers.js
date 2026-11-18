import newsServices from "../services/news.services.js";

const createNews = async (req, res) => {
  try {
    const newsData = await newsServices.createNews(
      req.body,
      req.file,
      req.user.id,
    );

    return res.status(201).json({
      message: "News created successfully",
      data: newsData,
    });
  } catch (error) {
    console.error(error);
    return res.status(error.statusCode || 400).json({ message: error.message });
  }
};

export default {
  createNews,
};
