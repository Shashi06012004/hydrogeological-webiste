import { Project } from "../models/Project.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { slugify } from "../utils/sanitize.js";

export const getPublicProjects = asyncHandler(async (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const filter = { status: "published" };
  if (category && category !== "All") {
    filter.category = category;
  }

  const projects = await Project.find(filter).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    data: projects,
  });
});

export const getPublicProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    slug: req.params.slug,
    status: "published",
  }).lean();

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

export const getAdminProjects = asyncHandler(async (_req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 }).lean();

  res.status(200).json({
    success: true,
    data: projects,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = payload.slug ? slugify(payload.slug) : slugify(payload.title);

  if (!payload.slug) {
    throw new ApiError(400, "A valid project title or slug is required");
  }

  const project = await Project.create(payload);

  res.status(201).json({
    success: true,
    data: project,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const existing = await Project.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Project not found");
  }

  const updates = { ...req.body };
  if (updates.slug) {
    updates.slug = slugify(updates.slug);
  }

  Object.assign(existing, updates);
  await existing.save();

  res.status(200).json({
    success: true,
    data: existing,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const existing = await Project.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, "Project not found");
  }

  for (const img of existing.images) {
    if (img.publicId) {
      await deleteUploadedImage(img.publicId);
    }
  }

  await existing.deleteOne();

  res.status(200).json({
    success: true,
    message: "Project deleted successfully",
  });
});
