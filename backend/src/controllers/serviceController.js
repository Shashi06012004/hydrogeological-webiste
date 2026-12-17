import { Service } from "../models/Service.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/sanitize.js";

export const getPublicServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ status: "published" })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  res.status(200).json({
    success: true,
    data: services,
  });
});

export const getPublicServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({
    slug: req.params.slug,
    status: "published",
  }).lean();

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  res.status(200).json({
    success: true,
    data: service,
  });
});

export const getAdminServices = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ displayOrder: 1, createdAt: 1 }).lean();

  res.status(200).json({
    success: true,
    data: services,
  });
});

export const createService = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = payload.slug ? slugify(payload.slug) : slugify(payload.title);

  if (!payload.slug) {
    throw new ApiError(400, "A valid title or slug is required");
  }

  const service = await Service.create(payload);

  res.status(201).json({
    success: true,
    data: service,
  });
});

export const updateService = asyncHandler(async (req, res) => {
  const existing = await Service.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Service not found");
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

export const deleteService = asyncHandler(async (req, res) => {
  const existing = await Service.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Service not found");
  }

  if (existing.imagePublicId) {
    await deleteUploadedImage(existing.imagePublicId);
  }

  await existing.deleteOne();

  res.status(200).json({
    success: true,
    message: "Service deleted successfully",
  });
});
