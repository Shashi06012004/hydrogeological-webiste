import mongoose, { Schema } from "mongoose";

export const PROJECT_CATEGORIES = [
  "Farm",
  "House",
  "Real Estate",
  "Industry",
  "Agricultural Surveys",
  "Residential Surveys",
  "Industrial Surveys",
  "Field Surveys",
  "Completed Projects",
];

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    titleTe: { type: String, default: "", trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      required: true,
      index: true,
    },
    projectType: {
      type: String,
      enum: ["Farm", "House", "Real Estate", "Industry"],
      default: "Farm",
    },
    description: { type: String, required: true, trim: true },
    descriptionTe: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true, maxlength: 180 },
    mandal: { type: String, default: "", trim: true, maxlength: 120 },
    district: { type: String, default: "", trim: true, maxlength: 120 },
    result: { type: String, default: "", trim: true, maxlength: 180 },
    year: { type: String, default: "", trim: true, maxlength: 20 },
    equipmentUsed: { type: [String], default: [] },
    images: [
      {
        url: { type: String, required: true, trim: true },
        publicId: { type: String, default: "" },
        caption: { type: String, default: "", trim: true },
      },
    ],
    isVerified: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ status: 1, category: 1, createdAt: -1 });

export const Project = mongoose.model("Project", projectSchema);
