import { v2 as cloudinary } from "cloudinary";

const uploadFiles = async (files) => {
  const uploadedFiles = [];
  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      // upload file to cloudinary
      cloudinary.uploader
        .upload_stream(
          {
            folder: "news-portal/uploads",
            allowed_formats: ["png", "jpg", "mp4", "webp"],
          },
          (error, data) => {
            if (error) return reject(error);

            return resolve(data);
          },
        )
        .end(file.buffer);
    });
    uploadedFiles.push(result);
  }

  return uploadedFiles;
};

export default uploadFiles;
