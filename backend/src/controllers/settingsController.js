import { BusinessSettings } from "../models/BusinessSettings.js";
import { deleteUploadedImage } from "../services/uploadService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export async function getOrCreateSettings() {
  let settings = await BusinessSettings.findOne({ singletonKey: "primary" });
  if (!settings) {
    settings = await BusinessSettings.create({ singletonKey: "primary" });
  }
  return settings;
}

export const getPublicSettings = asyncHandler(async (_req, res) => {
  const settings = await getOrCreateSettings();

  res.status(200).json({
    success: true,
    data: settings,
  });
});

export const updateBusinessSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettings();

  if (
    req.body.logoPublicId !== undefined &&
    settings.logoPublicId &&
    req.body.logoPublicId !== settings.logoPublicId
  ) {
    await deleteUploadedImage(settings.logoPublicId);
  }

  Object.assign(settings, req.body);
  await settings.save();

  res.status(200).json({
    success: true,
    data: settings,
  });
});
