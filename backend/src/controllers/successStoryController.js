import { SuccessStory } from "../models/SuccessStory.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPublicSuccessStories = asyncHandler(async (_req, res) => {
  const stories = await SuccessStory.find({
    status: "published",
    isVerified: true,
  })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: stories,
  });
});

export const getAdminSuccessStories = asyncHandler(async (_req, res) => {
  const stories = await SuccessStory.find()
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: stories,
  });
});

export const createSuccessStory = asyncHandler(async (req, res) => {
  const item = await SuccessStory.create(req.body);
  res.status(201).json({
    success: true,
    data: item,
  });
});

export const updateSuccessStory = asyncHandler(async (req, res) => {
  const existing = await SuccessStory.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Success story not found");
  }

  if (req.body.publicId !== undefined && existing.publicId && req.body.publicId !== existing.publicId) {
    await deleteUploadedImage(existing.publicId);
  }

  Object.assign(existing, req.body);
  await existing.save();

  res.status(200).json({
    success: true,
    data: existing,
  });
});

export const deleteSuccessStory = asyncHandler(async (req, res) => {
  const deleted = await SuccessStory.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, "Success story not found");
  }

  if (deleted.publicId) {
    await deleteUploadedImage(deleted.publicId);
  }

  res.status(200).json({
    success: true,
    message: "Success story deleted successfully",
  });
});
