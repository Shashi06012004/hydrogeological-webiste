const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i;

export function isVideoUrl(url = "") {
  if (!url || typeof url !== "string") return false;
  return VIDEO_EXT_RE.test(url.trim()) || url.includes("/video/upload/");
}

export function inferMediaType(url = "", explicitType = "") {
  if (explicitType === "video") return "video";
  if (explicitType === "image") return isVideoUrl(url) ? "video" : "image";
  return isVideoUrl(url) ? "video" : "image";
}

export const DEFAULT_HERO_SLIDES = [
  {
    id: "deccan-aquifer-strata",
    mediaType: "image",
    url: "/images/hero-deccan-aquifer.jpg",
    posterUrl: "",
    label: "Subsurface Aquifer Strata",
    labelTe: "భూగర్భ జల పొరలు",
    alt: "Geological cross-section beneath Telangana farmland showing water-bearing rock fractures and aquifer",
    durationSeconds: 6,
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "borewell-water-strike",
    mediaType: "image",
    url: "/images/hero-borewell-strike.jpg",
    posterUrl: "",
    label: "Groundwater Bore Strike",
    labelTe: "బోరులో నీటి ప్రవాహం",
    alt: "Truck-mounted borewell drilling rig in green Indian farmland with clear groundwater flowing",
    durationSeconds: 6,
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "specialist-field-survey",
    mediaType: "image",
    url: "/images/hero-indian-survey.jpg",
    posterUrl: "",
    label: "Geophysical Field Survey",
    labelTe: "జియోఫిజికల్ ఫీల్డ్ సర్వే",
    alt: "Hydrogeology specialists operating a digital groundwater survey detector with electrodes in farmland",
    durationSeconds: 6,
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "aquifer-cutaway",
    mediaType: "image",
    url: "/images/aquifer-hero-cutaway.jpg",
    posterUrl: "",
    label: "Fractured Rock Channels",
    labelTe: "రాతి పగుళ్ల నీటి పాయలు",
    alt: "Underground groundwater fracture network beneath agricultural farmland in Telangana and AP",
    durationSeconds: 6,
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "borewell-tapping",
    mediaType: "image",
    url: "/images/aquifer-borewell-tapping.jpg",
    posterUrl: "",
    label: "Pinpoint Borewell Tapping",
    labelTe: "ఖచ్చితమైన బోర్ పాయింట్",
    alt: "Cross-section showing borewell casing tapping directly into a deep underground fractured aquifer",
    durationSeconds: 6,
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "rig-rock-analysis",
    mediaType: "image",
    url: "/images/service-hydrogeology.jpg",
    posterUrl: "",
    label: "Drilling Sample Inspection",
    labelTe: "రాతి నమూనాల పరిశీలన",
    alt: "Geologist inspecting rock and soil samples beside a borewell drilling rig",
    durationSeconds: 6,
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "farmland-landscape",
    mediaType: "image",
    url: "/images/service-agricultural-land.jpg",
    posterUrl: "",
    label: "Agricultural Land Surveys",
    labelTe: "వ్యవసాయ భూమి సర్వేలు",
    alt: "Terraced green agricultural farmland prepared for scientific borewell point selection",
    durationSeconds: 6,
    displayOrder: 7,
    isActive: true,
  },
  {
    id: "survey-instruments-kit",
    mediaType: "image",
    url: "/images/equipment-field-kit.jpg",
    posterUrl: "",
    label: "Digital Survey Instruments",
    labelTe: "డిజిటల్ సర్వే పరికరాలు",
    alt: "Portable geophysical groundwater detector kit with electrodes and field cables",
    durationSeconds: 6,
    displayOrder: 8,
    isActive: true,
  },
  {
    id: "residential-marked-point",
    mediaType: "image",
    url: "/images/service-residential-plot.jpg",
    posterUrl: "",
    label: "Marked Plot Bore Point",
    labelTe: "మార్క్ చేసిన ప్లాట్ పాయింట్",
    alt: "Surveyed residential plot showing physically marked borewell drilling point",
    durationSeconds: 6,
    displayOrder: 9,
    isActive: true,
  },
];
