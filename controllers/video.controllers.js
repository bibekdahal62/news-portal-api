import * as videoService from "../services/video.services.js";
import { sendSuccess } from "../utils/response.js";

export const createVideo = async (req, res, next) => {
  try {
    const data = await videoService.createVideo(req.body, req.file);
    return sendSuccess(res, { statusCode: 201, message: "Video created", data });
  } catch (error) { next(error); }
};

export const getAll = async (req, res, next) => {
  try {
    const result = await videoService.getAll(req.validatedQuery, { public: true });
    return sendSuccess(res, { message: "Videos", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getBySlug = async (req, res, next) => {
  try {
    const data = await videoService.getBySlug(req.params.slug, { public: true });
    return sendSuccess(res, { message: "Video detail", data });
  } catch (error) { next(error); }
};

export const getById = async (req, res, next) => {
  try {
    const data = await videoService.getById(req.params.id);
    return sendSuccess(res, { message: "Video detail", data });
  } catch (error) { next(error); }
};

export const update = async (req, res, next) => {
  try {
    const data = await videoService.update(req.params.id, req.body, req.file);
    return sendSuccess(res, { message: "Video updated", data });
  } catch (error) { next(error); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await videoService.remove(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const publish = async (req, res, next) => {
  try {
    const data = await videoService.publish(req.params.id);
    return sendSuccess(res, { message: "Video published", data });
  } catch (error) { next(error); }
};

export const unpublish = async (req, res, next) => {
  try {
    const data = await videoService.unpublish(req.params.id);
    return sendSuccess(res, { message: "Video unpublished", data });
  } catch (error) { next(error); }
};
