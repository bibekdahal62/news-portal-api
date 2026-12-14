import * as settingService from "../services/setting.services.js";
import { sendSuccess } from "../utils/response.js";

export const getPublicSettings = async (req, res, next) => {
  try {
    const data = await settingService.getPublicSettings();
    return sendSuccess(res, { message: "Website settings", data });
  } catch (error) { next(error); }
};

export const updateSettings = async (req, res, next) => {
  try {
    const data = await settingService.updateSettings(req.body, req.files?.logo?.[0], req.files?.favicon?.[0]);
    return sendSuccess(res, { message: "Settings updated", data });
  } catch (error) { next(error); }
};
