import WebsiteSetting from "../models/WebsiteSetting.js";
import fileUploader from "../utils/fileUploader.js";
import AppError from "../utils/AppError.js";

export const getPublicSettings = async () => {
  let settings = await WebsiteSetting.findOne({});
  if (!settings) {
    settings = await WebsiteSetting.create({});
  }
  return settings;
};

export const updateSettings = async (data, logoFile, faviconFile) => {
  let settings = await WebsiteSetting.findOne({});
  if (!settings) {
    settings = await WebsiteSetting.create({});
  }

  if (logoFile) {
    if (settings.logo && settings.logo.publicId) {
      await fileUploader.deleteFile(settings.logo.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([logoFile]);
    settings.logo = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  if (faviconFile) {
    if (settings.favicon && settings.favicon.publicId) {
      await fileUploader.deleteFile(settings.favicon.publicId);
    }
    const uploaded = await fileUploader.uploadFiles([faviconFile]);
    settings.favicon = { url: uploaded[0].url, publicId: uploaded[0].publicId };
  }

  Object.assign(settings, data);
  await settings.save();
  return settings;
};

export default {
  getPublicSettings,
  updateSettings,
};
