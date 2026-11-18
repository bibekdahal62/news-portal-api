import dotenv from "dotenv";

dotenv.config();

const config = {
    port : process.env.PORT || 8000,
    mongodbUrl: process.env.MONGODB_URL || "mongodb://localhost:27017/news-portal",
    jwtSecret: process.env.JWT_SECRET || "s",
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME || "my_cloud_name",
        apiKey: process.env.CLOUDINARY_API_KEY || "my_key",
        apiSecret: process.env.CLOUDINARY_API_SECRET || "my_secret",
    },
}

export default config;