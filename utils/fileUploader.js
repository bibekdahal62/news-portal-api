import { v2 as cloudinary } from "cloudinary";

/**
 * Upload one or more files (buffers) to Cloudinary.
 * files: array of { buffer, originalname, mimetype, size }
 * Returns array of { url, publicId, format, bytes }
 */
const uploadFiles = async (files) => {
  if (!files || files.length === 0) return [];

  const uploadedFiles = [];
  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: process.env.CLOUDINARY_FOLDER || "news-portal",
          resource_type: "auto",
        },
        (error, data) => {
          if (error) return reject(error);
          return resolve({
            url: data.secure_url,
            publicId: data.public_id,
            format: data.format,
            bytes: data.bytes,
          });
        },
      );
      stream.end(file.buffer);
    });
    uploadedFiles.push(result);
  }

  return uploadedFiles;
};

/**
 * Delete a file from Cloudinary by its public id.
 */
const deleteFile = async (publicId) => {
  if (!publicId) return { success: false };
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return { success: result.result === "ok", publicId, result };
  } catch (error) {
    return { success: false, publicId, error: error.message };
  }
};

export default { uploadFiles, deleteFile };

