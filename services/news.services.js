import news from "../models/News.js";
import UploadFiles from "../utils/fileUploader.js";
import Category from "../models/Category.js";

const createNews = async (data, file, userID) => {
  const uploadedFile = await UploadFiles([file]);
  const uploadedFileUrl = uploadedFile[0].url;

  const category = await Category.findOne({ name: data.category });

   if (!category) {
     const error = new Error("Category does not exist");
     error.statusCode = 400;
     throw error;
   }

  const newsData = await news.create({
    ...data,
    imageUrl: uploadedFileUrl,
    createdBy: userID,
    category: category._id,
  });

  return newsData;
};

export default {
  createNews,
};
