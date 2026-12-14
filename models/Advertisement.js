import mongoose from "mongoose";

const advertisementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Advertisement title is required"],
      trim: true,
      maxlength: 100,
    },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: null },
    },
    destinationUrl: {
      type: String,
      required: [true, "Destination URL is required"],
      trim: true,
    },
    placement: {
      type: String,
      enum: ["header", "sidebar", "between-articles", "footer"],
      required: [true, "Placement is required"],
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

advertisementSchema.index({ placement: 1, isActive: 1, startDate: 1, endDate: 1 });
advertisementSchema.index({ displayOrder: 1 });

const Advertisement = mongoose.model("Advertisement", advertisementSchema);

export default Advertisement;
