import * as adService from "../services/advertisement.services.js";
import { sendSuccess } from "../utils/response.js";

export const getActiveByPlacement = async (req, res, next) => {
  try {
    const data = await adService.getActiveByPlacement();
    return sendSuccess(res, { message: "Active advertisements", data });
  } catch (error) { next(error); }
};

export const getAll = async (req, res, next) => {
  try {
    const result = await adService.getAll(req.validatedQuery);
    return sendSuccess(res, { message: "Advertisements", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getById = async (req, res, next) => {
  try {
    const data = await adService.getById(req.params.id);
    return sendSuccess(res, { message: "Advertisement", data });
  } catch (error) { next(error); }
};

export const create = async (req, res, next) => {
  try {
    const data = await adService.create(req.body, req.file);
    return sendSuccess(res, { statusCode: 201, message: "Advertisement created", data });
  } catch (error) { next(error); }
};

export const update = async (req, res, next) => {
  try {
    const data = await adService.update(req.params.id, req.body, req.file);
    return sendSuccess(res, { message: "Advertisement updated", data });
  } catch (error) { next(error); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await adService.remove(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const toggle = async (req, res, next) => {
  try {
    const data = await adService.toggle(req.params.id);
    return sendSuccess(res, { message: "Advertisement toggled", data });
  } catch (error) { next(error); }
};
