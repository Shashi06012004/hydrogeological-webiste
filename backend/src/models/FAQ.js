import mongoose, { Schema } from "mongoose";

const faqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true, maxlength: 300 },
    questionTe: { type: String, default: "", trim: true, maxlength: 350 },
    answer: { type: String, required: true, trim: true, maxlength: 2500 },
    answerTe: { type: String, default: "", trim: true, maxlength: 3000 },
    category: { type: String, default: "General", trim: true, maxlength: 80 },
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

faqSchema.index({ status: 1, displayOrder: 1 });

export const FAQ = mongoose.model("FAQ", faqSchema);
