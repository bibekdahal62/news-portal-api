import mongoose from "mongoose";

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: {
      type: String,
      required: [true, "Summary is required"],
      trim: true,
      maxlength: 400,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Author is required"],
    },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: null },
    },
    tags: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isBreaking: {
      type: Boolean,
      default: false,
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Indexes for frequently queried fields
newsSchema.index({ slug: 1 }, { unique: true });
newsSchema.index({ category: 1, status: 1, publishedAt: -1 });
newsSchema.index({ status: 1, publishedAt: -1, isFeatured: -1 });
newsSchema.index({ status: 1, isBreaking: -1, publishedAt: -1 });
newsSchema.index({ title: "text", summary: "text", content: "text", tags: "text" });

const News = mongoose.model("News", newsSchema);

export default News;
