import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    youtubeUrl: {
      type: String,
      required: [true, "YouTube URL is required"],
      trim: true,
    },
    videoId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 11,
    },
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
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    thumbnail: {
      url: { type: String, default: null },
      publicId: { type: String, default: null },
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    publishDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

videoSchema.index({ slug: 1 }, { unique: true });
videoSchema.index({ status: 1, publishDate: -1 });
videoSchema.index({ category: 1, status: 1 });

const Video = mongoose.model("Video", videoSchema);

export default Video;
