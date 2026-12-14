import * as pageService from "../services/page.services.js";
import { sendSuccess } from "../utils/response.js";

export const createPage = async (req, res, next) => {
  try {
    const data = await pageService.createPage(req.body);
    return sendSuccess(res, { statusCode: 201, message: "Page created", data });
  } catch (error) { next(error); }
};

export const getAll = async (req, res, next) => {
  try {
    const result = await pageService.getAll(req.validatedQuery);
    return sendSuccess(res, { message: "Pages", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getBySlug = async (req, res, next) => {
  try {
    const data = await pageService.getBySlug(req.params.slug);
    return sendSuccess(res, { message: "Page", data });
  } catch (error) { next(error); }
};

export const getById = async (req, res, next) => {
  try {
    const data = await pageService.getById(req.params.id);
    return sendSuccess(res, { message: "Page", data });
  } catch (error) { next(error); }
};

export const update = async (req, res, next) => {
  try {
    const data = await pageService.update(req.params.id, req.body);
    return sendSuccess(res, { message: "Page updated", data });
  } catch (error) { next(error); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await pageService.remove(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const publish = async (req, res, next) => {
  try {
    const data = await pageService.publish(req.params.id);
    return sendSuccess(res, { message: "Page published", data });
  } catch (error) { next(error); }
};

export const unpublish = async (req, res, next) => {
  try {
    const data = await pageService.unpublish(req.params.id);
    return sendSuccess(res, { message: "Page unpublished", data });
  } catch (error) { next(error); }
};
