import mongoose, { Schema } from "mongoose";

const heroSlideSchema = new Schema(
  {
    id: { type: String, default: "", trim: true, maxlength: 80 },
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    url: { type: String, required: true, trim: true, maxlength: 600 },
    posterUrl: { type: String, default: "", trim: true, maxlength: 600 },
    publicId: { type: String, default: "", trim: true, maxlength: 260 },
    label: { type: String, default: "", trim: true, maxlength: 120 },
    labelTe: { type: String, default: "", trim: true, maxlength: 140 },
    alt: { type: String, default: "", trim: true, maxlength: 220 },
    durationSeconds: { type: Number, min: 3, max: 60, default: 6 },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const businessSettingsSchema = new Schema(
  {
    singletonKey: { type: String, default: "primary", unique: true },
    businessName: {
      type: String,
      default: "Bore Point Survey & Groundwater Guidance",
      trim: true,
      maxlength: 160,
    },
    businessNameTe: {
      type: String,
      default: "బోర్ పాయింట్ సర్వే & భూగర్భ జల మార్గదర్శకత్వం",
      trim: true,
      maxlength: 180,
    },
    tagline: {
      type: String,
      default: "Scientific Bore Point Survey for Farmers, Houses & Real Estate",
      trim: true,
      maxlength: 220,
    },
    taglineTe: {
      type: String,
      default: "తెలంగాణ & ఆంధ్రప్రదేశ్‌లో శాస్త్రీయ బోర్ పాయింట్ సర్వే",
      trim: true,
      maxlength: 240,
    },
    location: {
      type: String,
      default: "Telangana & Andhra Pradesh, India",
      trim: true,
      maxlength: 180,
    },
    logo: { type: String, default: "", trim: true },
    logoPublicId: { type: String, default: "" },
    phone: { type: String, default: "8125376626", trim: true, maxlength: 40 },
    whatsapp: { type: String, default: "8125376626", trim: true, maxlength: 40 },
    email: { type: String, default: "", trim: true, maxlength: 160 },
    address: {
      type: String,
      default: "Telangana & Andhra Pradesh Field Survey Operations",
      trim: true,
      maxlength: 350,
    },
    businessHours: {
      type: String,
      default: "Mon – Sun: 6:00 AM – 8:30 PM",
      trim: true,
      maxlength: 160,
    },
    expectedResponseTime: {
      type: String,
      default: "Within 15–30 minutes by Phone or WhatsApp",
      trim: true,
      maxlength: 160,
    },
    googleReviewsUrl: { type: String, default: "", trim: true, maxlength: 400 },
    serviceAreas: {
      type: [String],
      default: [
        "Warangal",
        "Hanumakonda",
        "Karimnagar",
        "Khammam",
        "Nalgonda",
        "Nizamabad",
        "Suryapet",
        "Siddipet",
        "Hyderabad",
        "Vijayawada",
        "Guntur",
        "Tirupati",
      ],
    },
    socialLinks: {
      facebook: { type: String, default: "", trim: true },
      instagram: { type: String, default: "", trim: true },
      youtube: { type: String, default: "", trim: true },
      linkedin: { type: String, default: "", trim: true },
    },
    mapUrl: { type: String, default: "", trim: true, maxlength: 600 },
    footerDescription: {
      type: String,
      default:
        "Scientific underground water detection, borewell point marking, and depth guidance across Telangana and Andhra Pradesh.",
      trim: true,
      maxlength: 600,
    },
    primaryAdvisor: {
      name: { type: String, default: "Dr. S. Satheesh Kumar", trim: true, maxlength: 120 },
      title: { type: String, default: "Assistant Professor (Geology)", trim: true, maxlength: 140 },
      titleTe: { type: String, default: "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ)", trim: true, maxlength: 160 },
      photo: { type: String, default: "/images/about-team-fieldwork.jpg", trim: true },
      photoPublicId: { type: String, default: "" },
      qualifications: {
        type: String,
        default: "Assistant Professor in Geology with academic & applied hydrogeology specialization",
        trim: true,
        maxlength: 300,
      },
      experience: {
        type: String,
        default: "Geological field surveying and subsurface water-bearing fracture interpretation",
        trim: true,
        maxlength: 300,
      },
      previousWorksSummary: {
        type: String,
        default: "Guided farm, residential, layout, and institutional borewell surveys across Telangana and Andhra Pradesh.",
        trim: true,
        maxlength: 500,
      },
      researchSummary: {
        type: String,
        default: "Subsurface rock formations, fracture zones, and aquifer assessment in hard-rock and sedimentary terrains.",
        trim: true,
        maxlength: 500,
      },
    },
    secondaryContact: {
      name: { type: String, default: "K. Ramesh", trim: true, maxlength: 120 },
      role: { type: String, default: "Field Survey Coordinator", trim: true, maxlength: 120 },
      roleTe: { type: String, default: "ఫీల్డ్ సర్వే కోఆర్డినేటర్", trim: true, maxlength: 140 },
      phone: { type: String, default: "9949567557", trim: true, maxlength: 40 },
      whatsapp: { type: String, default: "9949567557", trim: true, maxlength: 40 },
      photo: { type: String, default: "", trim: true },
    },
    heroMedia: {
      fieldPhotoUrl: { type: String, default: "/images/hero-field-survey.jpg", trim: true },
      successVideoUrl: { type: String, default: "", trim: true },
      instrumentPhotoUrl: { type: String, default: "/images/equipment-field-kit.jpg", trim: true },
    },
    heroSlides: {
      type: [heroSlideSchema],
      default: [],
    },
    pricing: {
      startingPrice: { type: String, default: "Call for site-based quote", trim: true, maxlength: 120 },
      travelFeeNote: {
        type: String,
        default: "Nominal travel fee applies based on distance from nearest survey hub across Telangana & AP.",
        trim: true,
        maxlength: 300,
      },
      includedItems: {
        type: [String],
        default: [
          "On-site geophysical traverse scan across candidate lines",
          "Physical marking of primary and secondary bore points",
          "Expected depth range & drilling guidance",
          "WhatsApp / summary report for farmer or driller reference",
        ],
      },
      paymentTerms: {
        type: String,
        default: "Direct UPI / Cash payable on completion of the on-site field survey.",
        trim: true,
        maxlength: 300,
      },
      reschedulingPolicy: {
        type: String,
        default: "Free rescheduling for heavy rain, farm work, or drilling rig delays with prior call.",
        trim: true,
        maxlength: 300,
      },
    },
    trustMetrics: {
      yearsExperience: { type: String, default: "", trim: true, maxlength: 40 },
      surveysCompleted: { type: String, default: "", trim: true, maxlength: 40 },
      successRate: { type: String, default: "", trim: true, maxlength: 40 },
      districtsCovered: { type: String, default: "", trim: true, maxlength: 40 },
      clientCount: { type: String, default: "", trim: true, maxlength: 40 },
      serviceLocationsLabel: { type: String, default: "Telangana & Andhra Pradesh", trim: true, maxlength: 80 },
      guidanceBadge: {
        type: String,
        default: "Guidance by Assistant Professor (Geology)",
        trim: true,
        maxlength: 120,
      },
    },
    scientificDisclaimer: {
      type: String,
      default:
        "Groundwater availability depends on natural geology. Survey is a scientific assessment to identify the best possible bore point and is not an absolute guarantee of water yield.",
      trim: true,
      maxlength: 600,
    },
    scientificDisclaimerTe: {
      type: String,
      default:
        "భూగర్భ జల లభ్యత సహజ భూగర్భ పరిస్థితులపై ఆధారపడి ఉంటుంది. ఈ సర్వే ఉత్తమ బోర్ పాయింట్‌ను గుర్తించే శాస్త్రీయ పరిశీలన మాత్రమే; నీటి లభ్యతకు పూర్తి హామీ కాదు.",
      trim: true,
      maxlength: 600,
    },
  },
  {
    timestamps: true,
  }
);

export const BusinessSettings = mongoose.model("BusinessSettings", businessSettingsSchema);
