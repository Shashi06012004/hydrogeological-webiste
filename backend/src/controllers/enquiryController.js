import { Enquiry } from "../models/Enquiry.js";
import { Service } from "../models/Service.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { escapeRegex } from "../utils/sanitize.js";

export const createEnquiry = asyncHandler(async (req, res) => {
  const payload = { ...req.body };

  if (!payload.location) {
    payload.location = [payload.village, payload.mandal, payload.district].filter(Boolean).join(", ");
  }

  const matchedService = payload.service
    ? await Service.findOne({
        $or: [{ title: payload.service }, { slug: payload.service }],
      }).select("_id")
    : null;

  const enquiry = await Enquiry.create({
    ...payload,
    serviceRef: matchedService?._id,
    status: "New",
  });

  res.status(201).json({
    success: true,
    message: "Thank you. Your bore point survey enquiry has been recorded.",
    data: {
      id: enquiry._id,
      name: enquiry.name,
      service: enquiry.service,
      location: enquiry.location,
      village: enquiry.village,
      mandal: enquiry.mandal,
      district: enquiry.district,
      createdAt: enquiry.createdAt,
    },
  });
});

export const getAdminEnquiries = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(req.query.limit || 20)));
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const fromDate = typeof req.query.from === "string" ? req.query.from : undefined;
  const toDate = typeof req.query.to === "string" ? req.query.to : undefined;

  const filter = {};

  if (status && status !== "All") {
    filter.status = status;
  }

  if (search) {
    const safeRegex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { name: safeRegex },
      { phone: safeRegex },
      { email: safeRegex },
      { location: safeRegex },
      { village: safeRegex },
      { mandal: safeRegex },
      { district: safeRegex },
      { service: safeRegex },
    ];
  }

  if (fromDate || toDate) {
    const dateFilter = {};
    if (fromDate) {
      const parsedFrom = new Date(fromDate);
      if (!Number.isNaN(parsedFrom.getTime())) {
        dateFilter.$gte = parsedFrom;
      }
    }
    if (toDate) {
      const parsedTo = new Date(toDate);
      if (!Number.isNaN(parsedTo.getTime())) {
        parsedTo.setHours(23, 59, 59, 999);
        dateFilter.$lte = parsedTo;
      }
    }
    if (Object.keys(dateFilter).length > 0) {
      filter.createdAt = dateFilter;
    }
  }

  const [enquiries, total] = await Promise.all([
    Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Enquiry.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: enquiries,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

export const getAdminEnquiryById = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id).lean();
  if (!enquiry) {
    throw new ApiError(404, "Enquiry not found");
  }

  res.status(200).json({
    success: true,
    data: enquiry,
  });
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!enquiry) {
    throw new ApiError(404, "Enquiry not found");
  }

  res.status(200).json({
    success: true,
    data: enquiry,
  });
});

export const deleteEnquiry = asyncHandler(async (req, res) => {
  const deleted = await Enquiry.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, "Enquiry not found");
  }

  res.status(200).json({
    success: true,
    message: "Enquiry deleted successfully",
  });
});
