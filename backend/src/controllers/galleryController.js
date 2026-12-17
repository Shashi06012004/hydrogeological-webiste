import { Gallery } from "../models/Gallery.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPublicGallery = asyncHandler(async (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(60, Math.max(1, Number(req.query.limit || 24)));

  const filter = { status: "published" };
  if (category && category !== "All") {
    filter.category = category;
  }

  const [items, total] = await Promise.all([
    Gallery.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Gallery.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: items,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

export const getAdminGallery = asyncHandler(async (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const filter = {};
  if (category && category !== "All") {
    filter.category = category;
  }

  const items = await Gallery.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    data: items,
  });
});

export const createGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.create(req.body);

  res.status(201).json({
    success: true,
    data: item,
  });
});

export const updateGalleryItem = asyncHandler(async (req, res) => {
  const existing = await Gallery.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Gallery item not found");
  }

  if (
    req.body.publicId !== undefined &&
    existing.publicId &&
    req.body.publicId !== existing.publicId
  ) {
    await deleteUploadedImage(existing.publicId);
  }

  Object.assign(existing, req.body);
  await existing.save();

  res.status(200).json({
    success: true,
    data: existing,
  });
});

export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const existing = await Gallery.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Gallery item not found");
  }

  if (existing.publicId) {
    await deleteUploadedImage(existing.publicId);
  }

  await existing.deleteOne();

  res.status(200).json({
    success: true,
    message: "Gallery item deleted successfully",
  });
});
