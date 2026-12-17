import mongoose, { Schema } from "mongoose";

const testimonialSchema = new Schema(
  {
    authorName: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, default: "", trim: true, maxlength: 160 },
    village: { type: String, default: "", trim: true, maxlength: 100 },
    district: { type: String, default: "", trim: true, maxlength: 100 },
    propertyType: { type: String, default: "Farmer / Landowner", trim: true, maxlength: 100 },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    quote: { type: String, required: true, trim: true, maxlength: 800 },
    quoteTe: { type: String, default: "", trim: true, maxlength: 900 },
    videoUrl: { type: String, default: "", trim: true },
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

testimonialSchema.index({ status: 1, isVerified: 1, displayOrder: 1 });

export const Testimonial = mongoose.model("Testimonial", testimonialSchema);
