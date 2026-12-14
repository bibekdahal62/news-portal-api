import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: null },
    caption: { type: String, trim: true, default: "" },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Album title is required"],
      trim: true,
      maxlength: 150,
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
      maxlength: 500,
      default: "",
    },
    coverImage: {
      url: { type: String, default: null },
      publicId: { type: String, default: null },
    },
    images: [imageSchema],
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    publishDate: {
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

gallerySchema.index({ slug: 1 }, { unique: true });
gallerySchema.index({ status: 1, publishDate: -1 });

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;
