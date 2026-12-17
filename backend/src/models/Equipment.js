import mongoose, { Schema } from "mongoose";

const equipmentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    nameTe: { type: String, default: "", trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    subtitle: { type: String, default: "", trim: true, maxlength: 220 },
    description: { type: String, required: true, trim: true },
    simpleRoleEn: { type: String, default: "", trim: true },
    simpleRoleTe: { type: String, default: "", trim: true },
    depthRange: { type: String, default: "", trim: true, maxlength: 140 },
    honestLimits: { type: String, default: "", trim: true, maxlength: 400 },
    honestLimitsTe: { type: String, default: "", trim: true, maxlength: 450 },
    roleInAssessment: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
    imagePublicId: { type: String, default: "" },
    specifications: [
      {
        label: { type: String, required: true, trim: true },
        value: { type: String, required: true, trim: true },
      },
    ],
    capabilities: { type: [String], default: [] },
    gallery: [
      {
        url: { type: String, required: true, trim: true },
        publicId: { type: String, default: "" },
        caption: { type: String, default: "", trim: true },
      },
    ],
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

equipmentSchema.index({ status: 1, displayOrder: 1 });

export const Equipment = mongoose.model("Equipment", equipmentSchema);
