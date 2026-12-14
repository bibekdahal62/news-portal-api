import * as categoryService from "../services/category.services.js";
import { sendSuccess } from "../utils/response.js";

export const getAll = async (req, res, next) => {
  try {
    const result = await categoryService.getAllCategories(req.validatedQuery || {}, { public: true });
    return sendSuccess(res, { message: "Categories", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getAllAdmin = async (req, res, next) => {
  try {
    const result = await categoryService.getAllCategories(req.validatedQuery || {});
    return sendSuccess(res, { message: "Categories", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const create = async (req, res, next) => {
  try {
    const data = await categoryService.createCategory(req.body);
    return sendSuccess(res, { statusCode: 201, message: "Category created", data });
  } catch (error) { next(error); }
};

export const getById = async (req, res, next) => {
  try {
    const data = await categoryService.getCategoryById(req.params.id);
    return sendSuccess(res, { message: "Category", data });
  } catch (error) { next(error); }
};

export const getBySlug = async (req, res, next) => {
  try {
    const data = await categoryService.getCategoryBySlug(req.params.slug);
    return sendSuccess(res, { message: "Category", data });
  } catch (error) { next(error); }
};

export const update = async (req, res, next) => {
  try {
    const data = await categoryService.updateCategory(req.params.id, req.body);
    return sendSuccess(res, { message: "Category updated", data });
  } catch (error) { next(error); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await categoryService.deleteCategory(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const reorder = async (req, res, next) => {
  try {
    const result = await categoryService.reorderCategories(req.body);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const toggle = async (req, res, next) => {
  try {
    const data = await categoryService.toggleCategory(req.params.id);
    return sendSuccess(res, { message: "Category toggled", data });
  } catch (error) { next(error); }
};
