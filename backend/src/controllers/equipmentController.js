import { Equipment } from "../models/Equipment.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/sanitize.js";

export const getPublicEquipment = asyncHandler(async (_req, res) => {
  const equipment = await Equipment.find({ status: "published" })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  res.status(200).json({
    success: true,
    data: equipment,
  });
});

export const getPublicEquipmentBySlug = asyncHandler(async (req, res) => {
  const item = await Equipment.findOne({
    slug: req.params.slug,
    status: "published",
  }).lean();

  if (!item) {
    throw new ApiError(404, "Equipment item not found");
  }

  res.status(200).json({
    success: true,
    data: item,
  });
});

export const getAdminEquipment = asyncHandler(async (_req, res) => {
  const equipment = await Equipment.find().sort({ displayOrder: 1, createdAt: 1 }).lean();

  res.status(200).json({
    success: true,
    data: equipment,
  });
});

export const createEquipment = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = payload.slug ? slugify(payload.slug) : slugify(payload.name);

  if (!payload.slug) {
    throw new ApiError(400, "A valid equipment name or slug is required");
  }

  const equipment = await Equipment.create(payload);

  res.status(201).json({
    success: true,
    data: equipment,
  });
});

export const updateEquipment = asyncHandler(async (req, res) => {
  const existing = await Equipment.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Equipment item not found");
  }

  const updates = { ...req.body };
  if (updates.slug) {
    updates.slug = slugify(updates.slug);
  }

  if (
    updates.imagePublicId !== undefined &&
    existing.imagePublicId &&
    updates.imagePublicId !== existing.imagePublicId
  ) {
    await deleteUploadedImage(existing.imagePublicId);
  }

  Object.assign(existing, updates);
  await existing.save();

  res.status(200).json({
    success: true,
    data: existing,
  });
});

export const deleteEquipment = asyncHandler(async (req, res) => {
  const existing = await Equipment.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Equipment item not found");
  }

  if (existing.imagePublicId) {
    await deleteUploadedImage(existing.imagePublicId);
  }

  for (const img of existing.gallery) {
    if (img.publicId) {
      await deleteUploadedImage(img.publicId);
    }
  }

  await existing.deleteOne();

  res.status(200).json({
    success: true,
    message: "Equipment deleted successfully",
  });
});
