import categoryServices from "../services/category.services.js";

const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryServices.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const category = await categoryServices.createCategory(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message });
  }
};

export default {
  getAllCategories,
  createCategory,
};
