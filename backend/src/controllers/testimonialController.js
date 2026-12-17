import { Testimonial } from "../models/Testimonial.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPublicTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find({
    status: "published",
    isVerified: true,
  })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: testimonials,
  });
});

export const getAdminTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find()
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: testimonials,
  });
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const item = await Testimonial.create(req.body);
  res.status(201).json({
    success: true,
    data: item,
  });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const updated = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    throw new ApiError(404, "Testimonial not found");
  }

  res.status(200).json({
    success: true,
    data: updated,
  });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const deleted = await Testimonial.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, "Testimonial not found");
  }

  res.status(200).json({
    success: true,
    message: "Testimonial deleted successfully",
  });
});
