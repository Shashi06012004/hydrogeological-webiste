import mongoose, { Schema } from "mongoose";

const serviceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    titleTe: { type: String, default: "", trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    shortDescription: { type: String, required: true, trim: true, maxlength: 400 },
    shortDescriptionTe: { type: String, default: "", trim: true, maxlength: 450 },
    description: { type: String, required: true, trim: true },
    descriptionTe: { type: String, default: "", trim: true },
    whoForEn: { type: String, default: "", trim: true, maxlength: 220 },
    whoForTe: { type: String, default: "", trim: true, maxlength: 240 },
    startingPrice: { type: String, default: "", trim: true, maxlength: 80 },
    startingPriceTe: { type: String, default: "", trim: true, maxlength: 100 },
    whatItInvolves: { type: String, default: "", trim: true },
    whoNeedsIt: { type: [String], default: [] },
    whyUseful: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
    imagePublicId: { type: String, default: "" },
    benefits: { type: [String], default: [] },
    process: [
      {
        step: { type: Number, required: true },
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
      },
    ],
    faqs: [
      {
        question: { type: String, required: true, trim: true },
        answer: { type: String, required: true, trim: true },
      },
    ],
    seoTitle: { type: String, default: "", trim: true, maxlength: 160 },
    seoDescription: { type: String, default: "", trim: true, maxlength: 320 },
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

serviceSchema.index({ status: 1, displayOrder: 1 });

export const Service = mongoose.model("Service", serviceSchema);
