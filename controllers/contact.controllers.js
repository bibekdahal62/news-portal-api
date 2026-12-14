import * as contactService from "../services/contact.services.js";
import { sendSuccess } from "../utils/response.js";

export const createContact = async (req, res, next) => {
  try {
    const data = await contactService.createContact(req.body);
    return sendSuccess(res, { statusCode: 201, message: "Message submitted", data });
  } catch (error) { next(error); }
};

export const getAll = async (req, res, next) => {
  try {
    const result = await contactService.getAll(req.validatedQuery);
    return sendSuccess(res, { message: "Contact messages", data: result.data, meta: result.meta });
  } catch (error) { next(error); }
};

export const getById = async (req, res, next) => {
  try {
    const data = await contactService.getById(req.params.id);
    return sendSuccess(res, { message: "Message detail", data });
  } catch (error) { next(error); }
};

export const markRead = async (req, res, next) => {
  try {
    const data = await contactService.markRead(req.params.id, req.body.isRead);
    return sendSuccess(res, { message: "Message updated", data });
  } catch (error) { next(error); }
};

export const remove = async (req, res, next) => {
  try {
    const result = await contactService.remove(req.params.id);
    return sendSuccess(res, result);
  } catch (error) { next(error); }
};
