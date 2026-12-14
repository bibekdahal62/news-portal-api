import mongoose from "mongoose";

const staticPageSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: [true, "Page key is required"],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 50,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  { timestamps: true }
);

staticPageSchema.index({ slug: 1 }, { unique: true });
staticPageSchema.index({ pageKey: 1 }, { unique: true });
staticPageSchema.index({ status: 1 });

const StaticPage = mongoose.model("StaticPage", staticPageSchema);

export default StaticPage;
