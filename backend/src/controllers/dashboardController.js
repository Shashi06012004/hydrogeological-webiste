import { Enquiry, ENQUIRY_STATUSES } from "../models/Enquiry.js";
import { Equipment } from "../models/Equipment.js";
import { FAQ } from "../models/FAQ.js";
import { Gallery } from "../models/Gallery.js";
import { Project } from "../models/Project.js";
import { Service } from "../models/Service.js";
import { SuccessStory } from "../models/SuccessStory.js";
import { Testimonial } from "../models/Testimonial.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalEnquiries,
    statusCountsRaw,
    totalServices,
    publishedServices,
    totalEquipment,
    totalGallery,
    totalProjects,
    totalFaqs,
    totalSuccessStories,
    totalTestimonials,
    recentEnquiries,
    landTypeBreakdown,
    dailyTrend,
  ] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Service.countDocuments(),
    Service.countDocuments({ status: "published" }),
    Equipment.countDocuments(),
    Gallery.countDocuments(),
    Project.countDocuments(),
    FAQ.countDocuments(),
    SuccessStory.countDocuments(),
    Testimonial.countDocuments(),
    Enquiry.find().sort({ createdAt: -1 }).limit(8).lean(),
    Enquiry.aggregate([
      { $group: { _id: "$landType", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
    Enquiry.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  const statusCounts = {};
  for (const status of ENQUIRY_STATUSES) {
    statusCounts[status] = 0;
  }
  for (const row of statusCountsRaw) {
    statusCounts[row._id] = row.count;
  }

  res.status(200).json({
    success: true,
    data: {
      counts: {
        totalEnquiries,
        newEnquiries: statusCounts["New"] || 0,
        contactedEnquiries: statusCounts["Contacted"] || 0,
        followUpEnquiries: statusCounts["Follow-up"] || 0,
        convertedEnquiries: statusCounts["Converted"] || 0,
        closedEnquiries: statusCounts["Closed"] || 0,
        totalServices,
        publishedServices,
        totalEquipment,
        totalGallery,
        totalProjects,
        totalFaqs,
        totalSuccessStories,
        totalTestimonials,
      },
      statusBreakdown: ENQUIRY_STATUSES.map((status) => ({
        status,
        count: statusCounts[status] || 0,
      })),
      landTypeBreakdown: landTypeBreakdown.map((item) => ({
        landType: item._id || "Unspecified",
        count: item.count,
      })),
      dailyTrend: dailyTrend.map((item) => ({
        date: item._id,
        count: item.count,
      })),
      recentEnquiries,
    },
  });
});
