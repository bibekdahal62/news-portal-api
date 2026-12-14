import * as galleryService from "../services/gallery.services.js";
import { sendSuccess } from "../utils/response.js";

export const createAlbum = async (req, res, next) => {
  try {
    const data = await galleryService.createAlbum(req.body, req.file);
    return sendSuccess(res, { statusCode: 201, message: "Album created", data });
  } catch (error) { next(error); }
};

export const getAll = async (req, res, next) => {
  try {
    const result = await galleryService.getAll(req.validatedQuery, { public: true });
    return sendSuccess(res, { message: "Albums", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getAlbumBySlug = async (req, res, next) => {
  try {
    const data = await galleryService.getAlbumBySlug(req.params.slug, { public: true });
    return sendSuccess(res, { message: "Album detail", data });
  } catch (error) { next(error); }
};

export const getAlbumById = async (req, res, next) => {
  try {
    const data = await galleryService.getAlbumById(req.params.id);
    return sendSuccess(res, { message: "Album detail", data });
  } catch (error) { next(error); }
};

export const updateAlbum = async (req, res, next) => {
  try {
    const data = await galleryService.updateAlbum(req.params.id, req.body, req.file);
    return sendSuccess(res, { message: "Album updated", data });
  } catch (error) { next(error); }
};

export const uploadImages = async (req, res, next) => {
  try {
    const data = await galleryService.uploadImages(req.params.id, req.files);
    return sendSuccess(res, { message: "Images uploaded", data });
  } catch (error) { next(error); }
};

export const updateImage = async (req, res, next) => {
  try {
    const data = await galleryService.updateImage(req.params.id, req.params.imageId, req.body);
    return sendSuccess(res, { message: "Image updated", data });
  } catch (error) { next(error); }
};

export const removeImage = async (req, res, next) => {
  try {
    const data = await galleryService.removeImage(req.params.id, req.params.imageId);
    return sendSuccess(res, { message: "Image removed", data });
  } catch (error) { next(error); }
};

export const setCover = async (req, res, next) => {
  try {
    const data = await galleryService.setCover(req.params.id, req.params.imageId);
    return sendSuccess(res, { message: "Cover updated", data });
  } catch (error) { next(error); }
};

export const removeAlbum = async (req, res, next) => {
  try {
    const result = await galleryService.removeAlbum(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};

export const publish = async (req, res, next) => {
  try {
    const data = await galleryService.publish(req.params.id);
    return sendSuccess(res, { message: "Album published", data });
  } catch (error) { next(error); }
};

export const unpublish = async (req, res, next) => {
  try {
    const data = await galleryService.unpublish(req.params.id);
    return sendSuccess(res, { message: "Album unpublished", data });
  } catch (error) { next(error); }
};
