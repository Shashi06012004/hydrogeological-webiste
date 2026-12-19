import { useQuery } from "@tanstack/react-query";
import React, { createContext, useContext } from "react";
import { apiFetch } from "../services/api";

export const DEFAULT_SETTINGS = {
  businessName: "Telangana & AP Bore Point Survey",
  businessNameTe: "తెలంగాణ & ఏపీ బోర్ పాయింట్ సర్వే",
  tagline: "Revealing Hidden Underground Aquifers & Borewell Water Channels",
  taglineTe: "తెలంగాణ & ఆంధ్రప్రదేశ్‌లో శాస్త్రీయ బోర్ పాయింట్ సర్వే",
  location: "Telangana & Andhra Pradesh, India",
  logo: "",
  phone: "8125376626",
  whatsapp: "8125376626",
  email: "",
  address: "Telangana & Andhra Pradesh Field Survey Operations",
  businessHours: "Mon – Sun: 6:00 AM – 8:30 PM",
  expectedResponseTime: "Within 15–30 minutes by Phone or WhatsApp",
  googleReviewsUrl: "",
  serviceAreas: [
    "Warangal",
    "Hanumakonda",
    "Karimnagar",
    "Khammam",
    "Nalgonda",
    "Nizamabad",
    "Suryapet",
    "Siddipet",
    "Mahabubnagar",
    "Hyderabad",
    "Vijayawada",
    "Guntur",
    "Tirupati",
    "Kurnool",
  ],
  socialLinks: {},
  mapUrl: "",
  footerDescription:
    "Discovering invisible underground water channels, mapping subsurface aquifers, and marking exact borewell points across Telangana and Andhra Pradesh.",
  primaryAdvisor: {
    name: "Dr. S. Satheesh Kumar",
    title: "Assistant Professor (Geology)",
    titleTe: "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ)",
    photo: "/images/about-team-fieldwork.jpg",
    qualifications: "Assistant Professor in Geology with academic & applied hydrogeology specialization",
    experience: "Geological field surveying and subsurface water-bearing fracture interpretation",
    previousWorksSummary:
      "Guided agricultural, house plot, real estate layout, and commercial bore point surveys across Telangana & Andhra Pradesh.",
    researchSummary:
      "Specializes in evaluating hard-rock fractures, weathered aquifers, and layered formations across Telangana & AP soils.",
  },
  secondaryContact: {
    name: "K. Ramesh",
    role: "Field Survey Coordinator",
    roleTe: "ఫీల్డ్ సర్వే కోఆర్డినేటర్",
    phone: "9949567557",
    whatsapp: "9949567557",
    photo: "",
  },
  heroMedia: {
    fieldPhotoUrl: "/images/aquifer-hero-cutaway.jpg",
    successVideoUrl: "",
    instrumentPhotoUrl: "/images/aquifer-network-mapping.jpg",
  },
  heroSlides: [],
  pricing: {
    startingPrice: "Call for affordable farm / plot survey quote",
    travelFeeNote:
      "Travel charge depends on distance from nearest survey hub across Telangana & Andhra Pradesh.",
    includedItems: [
      "On-site subsurface water-channel & aquifer scan across your land",
      "Clear ground marking of best primary & backup bore point",
      "Practical depth range & drilling guidance before rig arrival",
      "WhatsApp / summary report for farmer or driller reference",
    ],
    paymentTerms: "Payable directly via UPI or Cash after completing the onsite field survey.",
    reschedulingPolicy:
      "Easy free rescheduling if heavy rain, crop work, or drilling rig timing changes.",
  },
  trustMetrics: {
    yearsExperience: "",
    surveysCompleted: "",
    successRate: "",
    districtsCovered: "",
    clientCount: "",
    serviceLocationsLabel: "Telangana & Andhra Pradesh",
    guidanceBadge: "Guidance by Assistant Professor (Geology)",
  },
  scientificDisclaimer:
    "Groundwater availability depends on natural geology. Survey is a scientific assessment to identify the best possible bore point and is not an absolute guarantee of water yield.",
  scientificDisclaimerTe:
    "భూగర్భ జల లభ్యత సహజ భూగర్భ పరిస్థితులపై ఆధారపడి ఉంటుంది. ఈ సర్వే ఉత్తమ బోర్ పాయింట్‌ను గుర్తించే శాస్త్రీయ పరిశీలన మాత్రమే; నీటి లభ్యతకు పూర్తి హామీ కాదు.",
};

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  isLoading: false,
});

export function SettingsProvider({ children }) {
  const { data, isLoading } = useQuery({
    queryKey: ["business-settings"],
    queryFn: () => apiFetch("/settings"),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const merged = data?.data
    ? {
        ...DEFAULT_SETTINGS,
        ...data.data,
        primaryAdvisor: { ...DEFAULT_SETTINGS.primaryAdvisor, ...(data.data.primaryAdvisor || {}) },
        secondaryContact: {
          ...DEFAULT_SETTINGS.secondaryContact,
          ...(data.data.secondaryContact || {}),
        },
        heroMedia: { ...DEFAULT_SETTINGS.heroMedia, ...(data.data.heroMedia || {}) },
        heroSlides: Array.isArray(data.data.heroSlides) ? data.data.heroSlides : [],
        pricing: { ...DEFAULT_SETTINGS.pricing, ...(data.data.pricing || {}) },
        trustMetrics: { ...DEFAULT_SETTINGS.trustMetrics, ...(data.data.trustMetrics || {}) },
      }
    : DEFAULT_SETTINGS;

  return (
    <SettingsContext.Provider
      value={{
        settings: merged,
        isLoading,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
