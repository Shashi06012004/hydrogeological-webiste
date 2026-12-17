import { FAQ } from "../models/FAQ.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPublicFaqs = asyncHandler(async (_req, res) => {
  const faqs = await FAQ.find({ status: "published" })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  res.status(200).json({
    success: true,
    data: faqs,
  });
});

export const getAdminFaqs = asyncHandler(async (_req, res) => {
  const faqs = await FAQ.find().sort({ displayOrder: 1, createdAt: 1 }).lean();

  res.status(200).json({
    success: true,
    data: faqs,
  });
});

export const createFaq = asyncHandler(async (req, res) => {
  const faq = await FAQ.create(req.body);

  res.status(201).json({
    success: true,
    data: faq,
  });
});

export const updateFaq = asyncHandler(async (req, res) => {
  const existing = await FAQ.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!existing) {
    throw new ApiError(404, "FAQ not found");
  }

  res.status(200).json({
    success: true,
    data: existing,
  });
});

export const deleteFaq = asyncHandler(async (req, res) => {
  const deleted = await FAQ.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, "FAQ not found");
  }

  res.status(200).json({
    success: true,
    message: "FAQ deleted successfully",
  });
});
