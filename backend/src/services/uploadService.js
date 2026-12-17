import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cloudinary } from "../config/cloudinary.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const LOCAL_UPLOADS_DIR = path.resolve(__dirname, "../../uploads");

const ALLOWED_IMAGE_MIMES = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const ALLOWED_VIDEO_MIMES = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
};

export function isAllowedImageMime(mimeType) {
  return Object.prototype.hasOwnProperty.call(ALLOWED_IMAGE_MIMES, mimeType);
}

export function isAllowedMediaMime(mimeType) {
  return (
    Object.prototype.hasOwnProperty.call(ALLOWED_IMAGE_MIMES, mimeType) ||
    Object.prototype.hasOwnProperty.call(ALLOWED_VIDEO_MIMES, mimeType)
  );
}

export async function uploadImageBuffer(buffer, mimeType, folder = "general", options = {}) {
  const allowVideo = Boolean(options.allowVideo);
  const valid = allowVideo ? isAllowedMediaMime(mimeType) : isAllowedImageMime(mimeType);
  if (!valid) {
    throw new ApiError(
      400,
      allowVideo
        ? "Only JPEG, PNG, WebP images and MP4/WebM videos are permitted"
        : "Only JPEG, PNG, and WebP images are permitted"
    );
  }

  const isVideo = Object.prototype.hasOwnProperty.call(ALLOWED_VIDEO_MIMES, mimeType);
  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "") || "general";

  if (env.isCloudinaryConfigured()) {
    const base64 = buffer.toString("base64");
    const dataUri = `data:${mimeType};base64,${base64}`;
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: `${env.cloudinary.folder}/${safeFolder}`,
      resource_type: isVideo ? "video" : "image",
      ...(isVideo ? {} : { transformation: [{ quality: "auto", fetch_format: "auto" }] }),
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      mediaType: isVideo ? "video" : "image",
      provider: "cloudinary",
    };
  }

  await fs.mkdir(path.join(LOCAL_UPLOADS_DIR, safeFolder), { recursive: true });
  const ext =
    ALLOWED_IMAGE_MIMES[mimeType] || ALLOWED_VIDEO_MIMES[mimeType] || (isVideo ? ".mp4" : ".jpg");
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const relativePath = `${safeFolder}/${filename}`;
  const diskPath = path.join(LOCAL_UPLOADS_DIR, relativePath);

  await fs.writeFile(diskPath, buffer);

  return {
    url: `/uploads/${relativePath}`,
    publicId: `local:${relativePath}`,
    mediaType: isVideo ? "video" : "image",
    provider: "local",
  };
}

export async function deleteUploadedImage(publicId) {
  if (!publicId) return;

  if (publicId.startsWith("local:")) {
    const rel = publicId.slice("local:".length);
    const resolved = path.resolve(LOCAL_UPLOADS_DIR, rel);
    if (!resolved.startsWith(LOCAL_UPLOADS_DIR)) {
      return;
    }
    try {
      await fs.unlink(resolved);
    } catch {
      // File may already be deleted
    }
    return;
  }

  if (env.isCloudinaryConfigured()) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch {
      // Ignore upstream cleanup errors
    }
  }
}
