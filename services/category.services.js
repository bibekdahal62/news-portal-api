import Category from "../models/Category.js";
import News from "../models/News.js";
import { generateSlug, makeUniqueSlug } from "../utils/slug.js";
import { paginate } from "../utils/pagination.js";
import AppError from "../utils/AppError.js";

export const getAllCategories = async (query, options = {}) => {
  const { public: isPublic = false } = options;

  const filter = isPublic ? { isActive: true } : {};
  if (!isPublic && query.isActive !== undefined) {
    filter.isActive = query.isActive;
  }

  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { slug: { $regex: query.search, $options: "i" } },
    ];
  }

  const { page, limit, skip, meta } = paginate({
    page: query.page,
    limit: query.limit,
    total: 0,
  });

  const sortOrder = isPublic
    ? { displayOrder: 1, name: 1 }
    : { [query.sort || "displayOrder"]: query.order === "desc" ? -1 : 1 };

  const [categories, total] = await Promise.all([
    Category.find(filter).sort(sortOrder).skip(skip).limit(limit),
    Category.countDocuments(filter),
  ]);

  meta.total = total;
  meta.totalPages = Math.ceil(total / limit);
  meta.page = page;
  meta.limit = limit;

  return { data: categories, meta };
};

export const createCategory = async (data) => {
  const existing = await Category.findOne({ name: data.name });
  if (existing) {
    throw new AppError("Category already exists.", 409);
  }

  let slug = generateSlug(data.name);
  slug = await makeUniqueSlug(Category, slug);

  const category = await Category.create({
    ...data,
    slug,
    displayOrder: data.displayOrder ?? 0,
  });

  return category;
};

export const getCategoryById = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError("Category not found.", 404);
  }
  return category;
};

export const getCategoryBySlug = async (slug) => {
  const category = await Category.findOne({ slug });
  if (!category) {
    throw new AppError("Category not found.", 404);
  }
  return category;
};

export const updateCategory = async (id, data) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError("Category not found.", 404);
  }

  if (data.name && data.name !== category.name) {
    const existing = await Category.findOne({
      name: data.name,
      _id: { $ne: id },
    });
    if (existing) {
      throw new AppError("Category name already exists.", 409);
    }
    category.slug = await makeUniqueSlug(
      Category,
      generateSlug(data.name),
      { excludeId: category._id }
    );
  }

  Object.assign(category, data);
  await category.save();
  return category;
};

export const deleteCategory = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError("Category not found.", 404);
  }

  const newsCount = await News.countDocuments({ category: id });
  if (newsCount > 0) {
    throw new AppError(
      `Cannot delete category: ${newsCount} news item(s) still reference it. Reassign or delete them first.`,
      400
    );
  }

  await Category.findByIdAndDelete(id);
  return { message: "Category deleted successfully." };
};

export const reorderCategories = async (orders) => {
  // orders: [{ id, displayOrder }]
  const bulkOps = orders.map(({ id, displayOrder }) => ({
    updateOne: {
      filter: { _id: id },
      update: { displayOrder },
    },
  }));
  await Category.bulkWrite(bulkOps);
  return { message: "Categories reordered." };
};

export const toggleCategory = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError("Category not found.", 404);
  }
  category.isActive = !category.isActive;
  await category.save();
  return category;
};

export default {
  getAllCategories,
  createCategory,
  getCategoryById,
  getCategoryBySlug,
  updateCategory,
  deleteCategory,
  reorderCategories,
  toggleCategory,
};
