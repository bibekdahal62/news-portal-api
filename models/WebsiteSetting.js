import mongoose from "mongoose";

const socialLinksSchema = new mongoose.Schema(
  {
    facebook: { type: String, trim: true, default: "" },
    twitter: { type: String, trim: true, default: "" },
    instagram: { type: String, trim: true, default: "" },
    youtube: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const websiteSettingSchema = new mongoose.Schema(
  {
    siteName: { type: String, trim: true, default: "Newsite" },
    siteDescription: { type: String, trim: true, default: "" },
    logo: { url: { type: String, default: null }, publicId: { type: String, default: null } },
    favicon: { url: { type: String, default: null }, publicId: { type: String, default: null } },
    contactPhone: { type: String, trim: true, default: "" },
    contactEmail: { type: String, trim: true, lowercase: true, default: "" },
    address: { type: String, trim: true, default: "" },
    socialLinks: { type: socialLinksSchema, default: {} },
  },
  { timestamps: true }
);

// Singleton: ensure only one settings document exists
websiteSettingSchema.pre("save", async function () {
  const count = await this.constructor.countDocuments({});
  if (count > 0 && !this._id) {
    throw new Error("Website settings already exist. Use update instead.");
  }
});

const WebsiteSetting = mongoose.model("WebsiteSetting", websiteSettingSchema);

export default WebsiteSetting;
