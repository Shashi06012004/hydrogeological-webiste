import mongoose, { Schema } from "mongoose";

export const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "Follow-up",
  "Converted",
  "Closed",
];

export const LAND_TYPES = [
  "Farm",
  "House",
  "Plot",
  "Industry",
  "Agricultural Land",
  "Residential",
  "Residential Plot",
  "Commercial",
  "Commercial Property",
  "Industrial Site",
  "Apartment / Layout",
  "Institutional / Government",
  "Other",
];

export const CONTACT_METHODS = ["Phone", "WhatsApp", "Email"];

const enquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30, index: true },
    email: { type: String, default: "", trim: true, lowercase: true, maxlength: 160 },
    village: { type: String, default: "", trim: true, maxlength: 120 },
    mandal: { type: String, default: "", trim: true, maxlength: 120 },
    district: { type: String, default: "", trim: true, maxlength: 120 },
    location: { type: String, required: true, trim: true, maxlength: 240 },
    landType: { type: String, required: true, trim: true, maxlength: 80 },
    landSize: { type: String, default: "", trim: true, maxlength: 80 },
    preferredDate: { type: String, default: "", trim: true, maxlength: 60 },
    mapPinUrl: { type: String, default: "", trim: true, maxlength: 500 },
    service: { type: String, default: "Bore Point Survey", trim: true, maxlength: 160 },
    serviceRef: { type: Schema.Types.ObjectId, ref: "Service", required: false },
    preferredContact: {
      type: String,
      enum: CONTACT_METHODS,
      default: "Phone",
    },
    message: { type: String, default: "", trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "New",
      index: true,
    },
    adminNotes: { type: String, default: "", trim: true, maxlength: 2000 },
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ createdAt: -1 });

export const Enquiry = mongoose.model("Enquiry", enquirySchema);
