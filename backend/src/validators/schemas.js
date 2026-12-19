import { z } from "zod";
import { GALLERY_CATEGORIES } from "../models/Gallery.js";
import { sanitizeText } from "../utils/sanitize.js";

const cleanString = (max = 200) =>
  z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().max(max));

export const loginSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address").toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const serviceSchema = z.object({
  title: cleanString(160).pipe(z.string().min(2, "Title is required")),
  titleTe: cleanString(180).optional().default(""),
  slug: z.string().trim().toLowerCase().optional(),
  shortDescription: cleanString(400).pipe(z.string().min(10, "Short description is required")),
  shortDescriptionTe: cleanString(450).optional().default(""),
  description: z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(20, "Detailed description is required")),
  descriptionTe: z
    .string()
    .transform((v) => sanitizeText(v))
    .optional()
    .default(""),
  whoForEn: cleanString(220).optional().default(""),
  whoForTe: cleanString(240).optional().default(""),
  startingPrice: cleanString(80).optional().default(""),
  startingPriceTe: cleanString(100).optional().default(""),
  whatItInvolves: z
    .string()
    .transform((v) => sanitizeText(v))
    .optional()
    .default(""),
  whoNeedsIt: z.array(cleanString(140)).optional().default([]),
  whyUseful: z
    .string()
    .transform((v) => sanitizeText(v))
    .optional()
    .default(""),
  image: z.string().trim().optional().default(""),
  imagePublicId: z.string().trim().optional().default(""),
  benefits: z.array(cleanString(200)).optional().default([]),
  process: z
    .array(
      z.object({
        step: z.number().int().min(1),
        title: cleanString(120),
        description: cleanString(400),
      })
    )
    .optional()
    .default([]),
  faqs: z
    .array(
      z.object({
        question: cleanString(240),
        answer: cleanString(1000),
      })
    )
    .optional()
    .default([]),
  seoTitle: cleanString(160).optional().default(""),
  seoDescription: cleanString(320).optional().default(""),
  status: z.enum(["published", "draft"]).optional().default("published"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const serviceUpdateSchema = serviceSchema.partial();

export const equipmentSchema = z.object({
  name: cleanString(140).pipe(z.string().min(2, "Equipment name is required")),
  nameTe: cleanString(160).optional().default(""),
  slug: z.string().trim().toLowerCase().optional(),
  subtitle: cleanString(220).optional().default(""),
  description: z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(15, "Description is required")),
  simpleRoleEn: cleanString(400).optional().default(""),
  simpleRoleTe: cleanString(450).optional().default(""),
  depthRange: cleanString(140).optional().default(""),
  honestLimits: cleanString(400).optional().default(""),
  honestLimitsTe: cleanString(450).optional().default(""),
  roleInAssessment: z
    .string()
    .transform((v) => sanitizeText(v))
    .optional()
    .default(""),
  image: z.string().trim().optional().default(""),
  imagePublicId: z.string().trim().optional().default(""),
  specifications: z
    .array(
      z.object({
        label: cleanString(100).pipe(z.string().min(1)),
        value: cleanString(250).pipe(z.string().min(1)),
      })
    )
    .optional()
    .default([]),
  capabilities: z.array(cleanString(220)).optional().default([]),
  gallery: z
    .array(
      z.object({
        url: z.string().trim().min(1),
        publicId: z.string().trim().optional().default(""),
        caption: cleanString(300).optional().default(""),
      })
    )
    .optional()
    .default([]),
  status: z.enum(["published", "draft"]).optional().default("published"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const equipmentUpdateSchema = equipmentSchema.partial();

export const gallerySchema = z.object({
  title: cleanString(160).pipe(z.string().min(2, "Title is required")),
  titleTe: cleanString(180).optional().default(""),
  mediaType: z.enum(["image", "video"]).optional().default("image"),
  imageUrl: z.string().trim().min(1, "Image URL is required"),
  videoUrl: z.string().trim().optional().default(""),
  publicId: z.string().trim().optional().default(""),
  category: z.enum(GALLERY_CATEGORIES),
  caption: cleanString(400).optional().default(""),
  captionTe: cleanString(450).optional().default(""),
  isPlaceholder: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("published"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const galleryUpdateSchema = gallerySchema.partial();

export const projectSchema = z.object({
  title: cleanString(180).pipe(z.string().min(3, "Project title is required")),
  titleTe: cleanString(200).optional().default(""),
  slug: z.string().trim().toLowerCase().optional(),
  category: z.enum([
    "Farm",
    "House",
    "Real Estate",
    "Industry",
    "Agricultural Surveys",
    "Residential Surveys",
    "Industrial Surveys",
    "Field Surveys",
    "Completed Projects",
  ]),
  projectType: z.enum(["Farm", "House", "Real Estate", "Industry"]).optional().default("Farm"),
  description: z
    .string()
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(15, "Description is required")),
  descriptionTe: cleanString(800).optional().default(""),
  location: cleanString(180).optional().default(""),
  mandal: cleanString(120).optional().default(""),
  district: cleanString(120).optional().default(""),
  result: cleanString(180).optional().default(""),
  year: cleanString(20).optional().default(""),
  equipmentUsed: z.array(cleanString(100)).optional().default([]),
  images: z
    .array(
      z.object({
        url: z.string().trim().min(1),
        publicId: z.string().trim().optional().default(""),
        caption: cleanString(300).optional().default(""),
      })
    )
    .optional()
    .default([]),
  isVerified: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("draft"),
});

export const projectUpdateSchema = projectSchema.partial();

export const successStorySchema = z.object({
  title: cleanString(180).pipe(z.string().min(3, "Story title is required")),
  titleTe: cleanString(200).optional().default(""),
  village: cleanString(120).pipe(z.string().min(2, "Village is required")),
  mandal: cleanString(120).optional().default(""),
  district: cleanString(120).pipe(z.string().min(2, "District is required")),
  landType: z.enum(["Farm", "House", "Real Estate", "Industry"]).optional().default("Farm"),
  farmerName: cleanString(120).optional().default(""),
  permissionGranted: z.boolean().optional().default(false),
  depthFound: cleanString(80).optional().default(""),
  waterYield: cleanString(120).optional().default(""),
  beforeSurveyNote: cleanString(350).optional().default(""),
  beforeSurveyNoteTe: cleanString(400).optional().default(""),
  pointMarkedNote: cleanString(350).optional().default(""),
  pointMarkedNoteTe: cleanString(400).optional().default(""),
  outcomeNote: cleanString(350).optional().default(""),
  outcomeNoteTe: cleanString(400).optional().default(""),
  mediaType: z.enum(["image", "video"]).optional().default("image"),
  mediaUrl: z.string().trim().optional().default(""),
  posterUrl: z.string().trim().optional().default(""),
  publicId: z.string().trim().optional().default(""),
  year: cleanString(20).optional().default(""),
  isVerified: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("draft"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const successStoryUpdateSchema = successStorySchema.partial();

export const faqSchema = z.object({
  question: cleanString(300).pipe(z.string().min(5, "Question is required")),
  questionTe: cleanString(350).optional().default(""),
  answer: cleanString(2500).pipe(z.string().min(10, "Answer is required")),
  answerTe: cleanString(3000).optional().default(""),
  category: cleanString(80).optional().default("General"),
  status: z.enum(["published", "draft"]).optional().default("published"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const faqUpdateSchema = faqSchema.partial();

export const enquiryCreateSchema = z
  .object({
    name: cleanString(120).pipe(z.string().min(2, "Full name is required")),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number"),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .optional()
      .or(z.literal("")),
    village: cleanString(120).optional().default(""),
    mandal: cleanString(120).optional().default(""),
    district: cleanString(120).optional().default(""),
    location: cleanString(240).optional().default(""),
    landType: cleanString(80).pipe(z.string().min(2, "Land type is required")),
    landSize: cleanString(80).optional().default(""),
    preferredDate: cleanString(60).optional().default(""),
    mapPinUrl: cleanString(500).optional().default(""),
    service: cleanString(160).optional().default("Bore Point Survey"),
    preferredContact: z.enum(["Phone", "WhatsApp", "Email"]).optional().default("Phone"),
    message: cleanString(2000).optional().default(""),
  })
  .refine(
    (data) =>
      Boolean(
        (data.location && data.location.trim().length >= 2) ||
          (data.village && data.village.trim().length >= 2 && data.district && data.district.trim().length >= 2)
      ),
    {
      message: "Please provide property location or village & district",
      path: ["location"],
    }
  );

export const enquiryUpdateSchema = z.object({
  status: z.enum(["New", "Contacted", "Follow-up", "Converted", "Closed"]).optional(),
  adminNotes: cleanString(2000).optional(),
});

const safeMediaUrl = (required = false) => {
  const base = z.string().trim().max(600);
  const checked = required ? base.min(1, "Media URL is required") : base;
  return checked.refine(
    (val) => !val || val.startsWith("/") || /^https?:\/\//i.test(val),
    "Media URL must be a relative path or http(s) URL"
  );
};

export const heroSlideSchema = z.object({
  id: cleanString(80).optional().default(""),
  mediaType: z.enum(["image", "video"]).optional().default("image"),
  url: safeMediaUrl(true),
  posterUrl: safeMediaUrl(false).optional().default(""),
  publicId: z.string().trim().max(260).optional().default(""),
  label: cleanString(120).optional().default(""),
  labelTe: cleanString(140).optional().default(""),
  alt: cleanString(220).optional().default(""),
  durationSeconds: z.coerce.number().int().min(3).max(60).optional().default(6),
  displayOrder: z.coerce.number().int().min(0).max(500).optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const businessSettingsSchema = z.object({
  businessName: cleanString(160).pipe(z.string().min(2)),
  businessNameTe: cleanString(180).optional().default(""),
  tagline: cleanString(220).optional().default(""),
  taglineTe: cleanString(240).optional().default(""),
  location: cleanString(180).optional().default(""),
  logo: z.string().trim().optional().default(""),
  logoPublicId: z.string().trim().optional().default(""),
  phone: cleanString(40).pipe(z.string().min(4)),
  whatsapp: cleanString(40).optional().default(""),
  email: cleanString(160).optional().default(""),
  address: cleanString(350).optional().default(""),
  businessHours: cleanString(160).optional().default(""),
  expectedResponseTime: cleanString(160).optional().default(""),
  googleReviewsUrl: z.string().trim().max(400).optional().default(""),
  serviceAreas: z.array(cleanString(120)).optional().default([]),
  socialLinks: z
    .object({
      facebook: z.string().trim().optional().default(""),
      instagram: z.string().trim().optional().default(""),
      youtube: z.string().trim().optional().default(""),
      linkedin: z.string().trim().optional().default(""),
    })
    .optional()
    .default({}),
  mapUrl: z.string().trim().max(600).optional().default(""),
  footerDescription: cleanString(600).optional().default(""),
  primaryAdvisor: z
    .object({
      name: cleanString(120).optional().default(""),
      title: cleanString(140).optional().default(""),
      titleTe: cleanString(160).optional().default(""),
      photo: z.string().trim().optional().default(""),
      photoPublicId: z.string().trim().optional().default(""),
      qualifications: cleanString(300).optional().default(""),
      experience: cleanString(300).optional().default(""),
      previousWorksSummary: cleanString(500).optional().default(""),
      researchSummary: cleanString(500).optional().default(""),
    })
    .optional(),
  secondaryContact: z
    .object({
      name: cleanString(120).optional().default(""),
      role: cleanString(120).optional().default(""),
      roleTe: cleanString(140).optional().default(""),
      phone: cleanString(40).optional().default(""),
      whatsapp: cleanString(40).optional().default(""),
      photo: z.string().trim().optional().default(""),
    })
    .optional(),
  heroMedia: z
    .object({
      fieldPhotoUrl: z.string().trim().optional().default(""),
      successVideoUrl: z.string().trim().optional().default(""),
      instrumentPhotoUrl: z.string().trim().optional().default(""),
    })
    .optional(),
  heroSlides: z.array(heroSlideSchema).max(20).optional(),
  pricing: z
    .object({
      startingPrice: cleanString(120).optional().default(""),
      travelFeeNote: cleanString(300).optional().default(""),
      includedItems: z.array(cleanString(200)).optional().default([]),
      paymentTerms: cleanString(300).optional().default(""),
      reschedulingPolicy: cleanString(300).optional().default(""),
    })
    .optional(),
  trustMetrics: z
    .object({
      yearsExperience: cleanString(40).optional().default(""),
      surveysCompleted: cleanString(40).optional().default(""),
      successRate: cleanString(40).optional().default(""),
      districtsCovered: cleanString(40).optional().default(""),
      clientCount: cleanString(40).optional().default(""),
      serviceLocationsLabel: cleanString(80).optional().default(""),
      guidanceBadge: cleanString(120).optional().default(""),
    })
    .optional(),
  scientificDisclaimer: cleanString(600).optional().default(""),
  scientificDisclaimerTe: cleanString(600).optional().default(""),
});

export const testimonialSchema = z.object({
  authorName: cleanString(120).pipe(z.string().min(2, "Author name is required")),
  location: cleanString(160).optional().default(""),
  village: cleanString(100).optional().default(""),
  district: cleanString(100).optional().default(""),
  propertyType: cleanString(100).optional().default("Farmer / Landowner"),
  rating: z.number().int().min(1).max(5).optional().default(5),
  quote: cleanString(800).pipe(z.string().min(10, "Testimonial text is required")),
  quoteTe: cleanString(900).optional().default(""),
  videoUrl: z.string().trim().optional().default(""),
  isVerified: z.boolean().optional().default(false),
  status: z.enum(["published", "draft"]).optional().default("draft"),
  displayOrder: z.number().int().min(0).optional().default(0),
});

export const testimonialUpdateSchema = testimonialSchema.partial();
