import { v2 as cloudinary } from "cloudinary";

import config from "./config.js";

const connectCloudinary = () => {
  try {
    cloudinary.config({
      cloud_name: config.cloudinary.cloudName,
      api_key: config.cloudinary.apiKey,
      api_secret: config.cloudinary.apiSecret,
    });

    console.log("Cloudinary connected successfully..");
  } catch (error) {
    console.log("Error connecting to Cloudinary:", error.message);
  }
};

export default connectCloudinary;
