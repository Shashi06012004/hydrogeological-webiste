import mongoose, { Schema } from "mongoose";

export const GALLERY_CATEGORIES = [
  "Field Survey Activities",
  "Agricultural Land",
  "Survey Instruments",
  "Team / Professionals",
  "Completed Fieldwork",
  "Farm",
  "House",
  "Real Estate",
  "Success Water",
  "Instruments",
  "Equipment",
  "Field Surveys",
  "Agricultural Surveys",
  "Residential Surveys",
  "Industrial Surveys",
  "Completed Projects",
];

const gallerySchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    titleTe: { type: String, default: "", trim: true, maxlength: 180 },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    imageUrl: { type: String, required: true, trim: true },
    videoUrl: { type: String, default: "", trim: true },
    publicId: { type: String, default: "", trim: true },
    category: {
      type: String,
      enum: GALLERY_CATEGORIES,
      required: true,
      index: true,
    },
    caption: { type: String, default: "", trim: true, maxlength: 400 },
    captionTe: { type: String, default: "", trim: true, maxlength: 450 },
    isPlaceholder: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
      index: true,
    },
    displayOrder: { type: Number, default: 0, index: true },
  },
  {
    timestamps: true,
  }
);

gallerySchema.index({ status: 1, category: 1, displayOrder: 1 });

export const Gallery = mongoose.model("Gallery", gallerySchema);
