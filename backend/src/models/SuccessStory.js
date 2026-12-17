import mongoose, { Schema } from "mongoose";

const successStorySchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    titleTe: { type: String, default: "", trim: true, maxlength: 200 },
    village: { type: String, required: true, trim: true, maxlength: 120 },
    mandal: { type: String, default: "", trim: true, maxlength: 120 },
    district: { type: String, required: true, trim: true, maxlength: 120 },
    landType: {
      type: String,
      enum: ["Farm", "House", "Real Estate", "Industry"],
      default: "Farm",
    },
    farmerName: { type: String, default: "", trim: true, maxlength: 120 },
    permissionGranted: { type: Boolean, default: false },
    depthFound: { type: String, default: "", trim: true, maxlength: 80 },
    waterYield: { type: String, default: "", trim: true, maxlength: 120 },
    beforeSurveyNote: { type: String, default: "", trim: true, maxlength: 350 },
    beforeSurveyNoteTe: { type: String, default: "", trim: true, maxlength: 400 },
    pointMarkedNote: { type: String, default: "", trim: true, maxlength: 350 },
    pointMarkedNoteTe: { type: String, default: "", trim: true, maxlength: 400 },
    outcomeNote: { type: String, default: "", trim: true, maxlength: 350 },
    outcomeNoteTe: { type: String, default: "", trim: true, maxlength: 400 },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    mediaUrl: { type: String, default: "", trim: true },
    posterUrl: { type: String, default: "", trim: true },
    publicId: { type: String, default: "", trim: true },
    year: { type: String, default: "", trim: true, maxlength: 20 },
    isVerified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
      index: true,
    },
    displayOrder: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
  }
);

successStorySchema.index({ status: 1, isVerified: 1, displayOrder: 1 });

export const SuccessStory = mongoose.model("SuccessStory", successStorySchema);
