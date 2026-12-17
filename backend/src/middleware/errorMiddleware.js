import mongoose from "mongoose";
import multer from "multer";
import { ZodError } from "zod";
import { ApiError } from "../utils/ApiError.js";

export function notFoundHandler(_req, _res, next) {
  next(new ApiError(404, "Requested API endpoint was not found"));
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details !== undefined ? { details: err.details } : {}),
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      details: err.errors.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Uploaded image exceeds the maximum allowed size of 5 MB"
        : err.message;
    res.status(400).json({
      success: false,
      message,
    });
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({
      success: false,
      message: "Invalid resource identifier format",
    });
    return;
  }

  if (typeof err === "object" && err !== null && err.code === 11000) {
    res.status(409).json({
      success: false,
      message: "A record with this unique identifier or slug already exists",
    });
    return;
  }

  if (process.env.NODE_ENV !== "production") {
    console.error("[API Error]", err);
  }

  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred",
  });
}
