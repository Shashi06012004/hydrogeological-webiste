import multer from "multer";
import {
  deleteUploadedImage,
  isAllowedImageMime,
  isAllowedMediaMime,
  uploadImageBuffer,
} from "../services/uploadService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 10,
  },
  fileFilter(_req, file, cb) {
    if (!isAllowedImageMime(file.mimetype)) {
      cb(new ApiError(400, "Only JPEG, PNG, and WebP images are permitted"));
      return;
    }
    cb(null, true);
  },
});

export const uploadMediaMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    if (!isAllowedMediaMime(file.mimetype)) {
      cb(new ApiError(400, "Only JPEG, PNG, WebP images and MP4/WebM videos are permitted"));
      return;
    }
    cb(null, true);
  },
});

export const uploadSingleImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Please attach an image file to upload");
  }

  const folder = typeof req.body.folder === "string" ? req.body.folder : "general";
  const result = await uploadImageBuffer(req.file.buffer, req.file.mimetype, folder);

  res.status(201).json({
    success: true,
    data: result,
  });
});

export const uploadSingleMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Please attach an image or video file to upload");
  }

  const folder = typeof req.body.folder === "string" ? req.body.folder : "media";
  const result = await uploadImageBuffer(req.file.buffer, req.file.mimetype, folder, {
    allowVideo: true,
  });

  res.status(201).json({
    success: true,
    data: result,
  });
});

export const uploadMultipleImages = asyncHandler(async (req, res) => {
  const files = req.files;
  if (!files || files.length === 0) {
    throw new ApiError(400, "Please attach at least one image file");
  }

  const folder = typeof req.body.folder === "string" ? req.body.folder : "gallery";
  const results = await Promise.all(
    files.map((file) => uploadImageBuffer(file.buffer, file.mimetype, folder))
  );

  res.status(201).json({
    success: true,
    data: results,
  });
});

export const removeUploadedImage = asyncHandler(async (req, res) => {
  const publicId = typeof req.body?.publicId === "string" ? req.body.publicId : "";
  if (!publicId) {
    throw new ApiError(400, "publicId is required");
  }

  await deleteUploadedImage(publicId);

  res.status(200).json({
    success: true,
    message: "Media deleted",
  });
});
