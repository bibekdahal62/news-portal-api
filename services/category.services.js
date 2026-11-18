import News from "../models/News.js";
import Category from "../models/Category.js";
import User from "../models/User.js";

const getAllCategories = async () => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });

  return categories.map((category) => ({
    id: category._id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    createdAt: category.createdAt,
    isActive: category.isActive,
  }));
};

const createCategory = async (data) => {
  const existingCategory = await Category.findOne({ name: data.name });

  if (existingCategory) {
    const error = new Error("Category already exists");
    error.statusCode = 400;
    throw error;
  }

  const category = await Category.create({
    name: data.name,
    slug: data.name.toLowerCase().replace(/\s+/g, "-"),
    description: data.description,
  });

  return {
    id: category._id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    createdAt: category.createdAt,
    isActive: category.isActive,
  };
};

export default {
  getAllCategories,
  createCategory,
};
