import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.js";
import { BusinessSettings } from "../models/BusinessSettings.js";
import { Equipment } from "../models/Equipment.js";
import { FAQ } from "../models/FAQ.js";
import { Gallery } from "../models/Gallery.js";
import { Project } from "../models/Project.js";
import { Service } from "../models/Service.js";
import { SuccessStory } from "../models/SuccessStory.js";

export async function seedDatabase() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "admin@example.com").toLowerCase().trim();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMeStrongPassword!123";
  const adminName = process.env.SEED_ADMIN_NAME || "Platform Administrator";

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "super_admin",
      isActive: true,
    });
    console.log(`[Seed] Created initial admin account for ${adminEmail}`);
  }

  const existingSettings = await BusinessSettings.findOne({ singletonKey: "primary" });
  if (!existingSettings) {
    await BusinessSettings.create({
      singletonKey: "primary",
      businessName: "Telangana & AP Bore Point Survey",
      businessNameTe: "తెలంగాణ & ఏపీ బోర్ పాయింట్ సర్వే",
      tagline: "Revealing Hidden Underground Aquifers & Borewell Water Channels",
      taglineTe: "తెలంగాణ & ఆంధ్రప్రదేశ్‌లో భూగర్భ జల పొరలు & సరైన బోర్ పాయింట్ గుర్తింపు",
      location: "Telangana & Andhra Pradesh, India",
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
    });
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany([
      {
        title: "Farm Bore Point Survey",
        titleTe: "వ్యవసాయ భూమి బోర్ పాయింట్ సర్వే",
        slug: "farm-bore-point-survey",
        shortDescription:
          "Reveal hidden underground water channels across agricultural lands in Telangana & AP to locate the strongest aquifer zone for irrigation.",
        shortDescriptionTe:
          "పంట పొలాలకు నీటి కోసం డ్రిల్లింగ్ చేసే ముందు, పొలం అడుగున నీటి పాయలు ఎక్కడ ప్రవహిస్తున్నాయో గుర్తించి సరైన బోర్ పాయింట్ చూపిస్తాము.",
        description:
          "Before spending lakhs on drilling in agricultural land, we map subsurface aquifer fractures and underground water streams across your farm so you drill directly into productive water-bearing zones.",
        descriptionTe:
          "పొలంలో ఊహాజనితంగా బోర్ వేసి నష్టపోకుండా, పొలం అడుగున ప్రవహించే భూగర్భ జల పాయలను శాస్త్రీయంగా గుర్తించి బోర్ పాయింట్ మార్క్ చేస్తాము.",
        whoForEn: "Farmers, orchards, mango/cotton/paddy lands, dairy farms",
        whoForTe: "రైతులు, పండ్ల తోటలు, వ్యవసాయ భూములు & డెయిరీ ఫారాలు",
        startingPrice: "Farmer-friendly fee (Call for quote)",
        startingPriceTe: "రైతులకు అందుబాటు ధర (కాల్ చేసి తెలుసుకోండి)",
        image: "/images/aquifer-hero-cutaway.jpg",
        benefits: [
          "Visualizes hidden aquifer fractures across multiple acres",
          "Marks primary and alternative farm bore points",
          "Advises practical expected water-table depth range",
        ],
        seoTitle: "Farm Bore Point Survey in Telangana & AP | Agricultural Water Detection",
        seoDescription:
          "Scientific farm bore point survey revealing underground aquifers in Telugu and English across Telangana and Andhra Pradesh.",
        status: "published",
        displayOrder: 1,
      },
      {
        title: "House Bore Point Survey",
        titleTe: "ఇంటి స్థలం బోర్ పాయింట్ సర్వే",
        slug: "house-bore-point-survey",
        shortDescription:
          "Pinpoint subsurface water streams inside compact residential plots keeping rig space, septic tanks, and setback clearances safe.",
        shortDescriptionTe:
          "ఇంటి నిర్మాణానికి ముందు లేదా ఉన్న ఇంటి ఆవరణలో రిగ్ వాహనం పట్టే చోట, అడుగున నీటి జాడ ఉన్న పాయింట్‌ను ఖచ్చితంగా గుర్తిస్తాము.",
        description:
          "Finding underground water inside a 150 to 500 sq. yard plot requires comparing subsurface moisture channels across every drillable corner before calling the rig.",
        descriptionTe:
          "చిన్న ఇంటి స్థలాల్లో కూడా రిగ్ వెళ్లే చోట, సెప్టిక్ ట్యాంక్ మరియు పిల్లర్లకు దూరంగా భూగర్భ నీటి పాయ ఉన్న చోట బోర్ పాయింట్ మార్క్ చేస్తాము.",
        whoForEn: "Home builders, residential plot owners, apartments & villas",
        whoForTe: "కొత్త ఇల్లు కట్టేవారు, ప్లాట్ ఓనర్లు & అపార్ట్‌మెంట్లు",
        startingPrice: "Plot survey fee (Confirm by call)",
        startingPriceTe: "ప్లాట్ సర్వే ఫీజు (కాల్ ద్వారా తెలుసుకోండి)",
        image: "/images/service-residential-plot.jpg",
        benefits: [
          "Scans every drillable corner of your residential plot",
          "Ensures clearance from walls, sumps, and septic tanks",
          "Quick 45–60 minute inspection with instant guidance",
        ],
        seoTitle: "House Bore Point Survey | Residential Plot Water Detection Telangana & AP",
        seoDescription:
          "Scientific borewell point checking for independent houses and residential plots in Telangana & Andhra Pradesh.",
        status: "published",
        displayOrder: 2,
      },
      {
        title: "Real Estate Plot Survey",
        titleTe: "రియల్ ఎస్టేట్ లేఅవుట్ సర్వే",
        slug: "real-estate-plot-survey",
        shortDescription:
          "Map underground aquifer networks across DTCP/HMDA layouts and gated ventures to plan high-potential overhead tank bore points.",
        shortDescriptionTe:
          "వెంచర్లు, గేటెడ్ కమ్యూనిటీలు మరియు పెద్ద లేఅవుట్‌లలో ప్రధాన వాటర్ ట్యాంక్ కోసం బలమైన భూగర్భ జల పాయింట్లను గుర్తిస్తాము.",
        description:
          "Developers across Hyderabad suburbs, Warangal, Karimnagar, Vijayawada, and Guntur rely on subsurface aquifer mapping before finalizing layout water tanks and bore positions.",
        descriptionTe:
          "వెంచర్లు లేదా రియల్ ఎస్టేట్ లేఅవుట్ అభివృద్ధి చేసేవారు ట్యాంకుల ప్లానింగ్‌కు ముందే భూగర్భ జల నెట్‌వర్క్ ఉన్న పాయింట్లను గుర్తించవచ్చు.",
        whoForEn: "Venture developers, gated layouts, housing societies",
        whoForTe: "వెంచర్ డెవలపర్లు, లేఅవుట్లు & హౌసింగ్ కాలనీలు",
        startingPrice: "Custom venture package",
        startingPriceTe: "వెంచర్ విస్తీర్ణాన్ని బట్టి ఛార్జీలు",
        image: "/images/aquifer-network-mapping.jpg",
        benefits: [
          "Maps 2 to 5 priority aquifer zones across large ventures",
          "Coordinates point selection with planned sump & tank blocks",
          "Guidance by Geology Assistant Professor",
        ],
        seoTitle: "Real Estate Venture Borewell Survey Telangana & Andhra Pradesh",
        seoDescription:
          "Groundwater survey and multi-point aquifer selection for real estate layouts in Telangana & AP.",
        status: "published",
        displayOrder: 3,
      },
      {
        title: "Industry & Commercial Survey",
        titleTe: "పరిశ్రమలు & వాణిజ్య స్థలాల సర్వే",
        slug: "industry-commercial-survey",
        shortDescription:
          "Subsurface aquifer and fracture-channel survey for factories, cold storages, rice mills, schools, hospitals, and commercial campuses.",
        shortDescriptionTe:
          "ఫ్యాక్టరీలు, రైస్ మిల్లులు, కోల్డ్ స్టోరేజీలు, స్కూల్స్ మరియు ఆసుపత్రుల కోసం భూగర్భ జల పొరల సర్వే.",
        description:
          "Commercial and industrial setups need dependable water planning. We map deeper aquifer channels across wide campus boundaries under geological faculty guidance.",
        descriptionTe:
          "వ్యాపార మరియు పారిశ్రామిక అవసరాల కోసం భూమిలోని అన్ని వైపులా భూగర్భ నీటి పగుళ్లను పరీక్షించి మెరుగైన పాయింట్ చూపిస్తాము.",
        whoForEn: "Factories, warehouses, schools, hospitals, hotels",
        whoForTe: "ఫ్యాక్టరీలు, గోదాములు, విద్యాసంస్థలు & ఆసుపత్రులు",
        startingPrice: "Site-specific quotation",
        startingPriceTe: "స్థల విస్తీర్ణాన్ని బట్టి ధర",
        image: "/images/service-hydrogeology.jpg",
        benefits: [
          "Evaluates interference spacing between multiple campus bores",
          "Supports campus water storage planning",
          "Structured geology-backed survey summary",
        ],
        seoTitle: "Commercial & Industrial Borewell Survey Telangana & AP",
        seoDescription:
          "Industrial groundwater detection and commercial bore point survey across Telangana and Andhra Pradesh.",
        status: "published",
        displayOrder: 4,
      },
      {
        title: "Failed Bore Re-check",
        titleTe: "విఫలమైన బోరు రీ-చెక్ సర్వే",
        slug: "failed-bore-recheck",
        shortDescription:
          "Inspect dry or low-yield borewell zones to see where active subsurface water channels actually pass nearby on your land.",
        shortDescriptionTe:
          "గతంలో వేసిన బోరు ఫెయిల్ అయినా లేదా నీరు తగ్గిపోయినా, దాని పక్కన అసలైన నీటి పగులు ఎక్కడ వెళుతుందో పరిశీలించి కొత్త పాయింట్ గుర్తిస్తాము.",
        description:
          "Many farmers come to us after one or two dry borewells missed a nearby fracture stream by just 20–40 feet. We trace subsurface channels across the rest of your property.",
        descriptionTe:
          "ఇంతకు ముందు బోరు ఎందుకు ఫెయిల్ అయిందో కారణాలు తెలుసుకొని, మీ పొలంలో లేదా ప్లాట్‌లో మెరుగైన నీటి ప్రవాహం ఎక్కడ ఉందో గుర్తిస్తాము.",
        whoForEn: "Owners with dry borewells, low-yield or seasonal failed bores",
        whoForTe: "గతంలో బోరు ఎండిపోయిన లేదా తక్కువ నీరు పడిన రైతులు & యజమానులు",
        startingPrice: "Diagnostic re-check fee",
        startingPriceTe: "రీ-చెక్ సర్వే ఫీజు (కాల్ ద్వారా తెలుసుకోండి)",
        image: "/images/about-team-fieldwork.jpg",
        benefits: [
          "Evaluates why an existing point missed active fractures",
          "Traces alternate water-bearing channels across your land",
          "Honest advice when deeper drilling or new location isn't favorable",
        ],
        seoTitle: "Failed Borewell Re-Check Survey in Telangana & Andhra Pradesh",
        seoDescription:
          "Scientific re-inspection for failed or dry borewells across Telangana and Andhra Pradesh.",
        status: "published",
        displayOrder: 5,
      },
      {
        title: "Bore Depth Guidance",
        titleTe: "బోరు లోతు మరియు డ్రిల్లింగ్ మార్గదర్శకత్వం",
        slug: "bore-depth-guidance",
        shortDescription:
          "Clear pre-drilling guidance on expected aquifer depth layers, water-table zones, and casing pipe planning.",
        shortDescriptionTe:
          "ఎన్ని అడుగుల లోతులో నీటి పొరలు రావచ్చో, వాటర్ టేబుల్ ఎక్కడ ఉందో మరియు కేసింగ్ పైపు ఎంత వేయాలో స్పష్టమైన సూచనలు ఇస్తాము.",
        description:
          "Knowing approximate aquifer depth layers helps farmers and house owners budget drilling rigs realistically and stop at productive water-bearing fracture zones.",
        descriptionTe:
          "డ్రిల్లింగ్ సమయంలో ఎక్కడ నీటి పొరలు తగిలే అవకాశం ఉందో, ఎంత లోతు వరకు వెళ్లడం మంచిదో స్పష్టమైన అవగాహన కల్పిస్తాము.",
        whoForEn: "Anyone preparing to call a borewell drilling rig",
        whoForTe: "బోరు వేయించడానికి సిద్ధంగా ఉన్న రైతులు & ఇంటి యజమానులు",
        startingPrice: "Included with site survey",
        startingPriceTe: "సర్వేతో పాటు అందించబడుతుంది",
        image: "/images/aquifer-borewell-tapping.jpg",
        benefits: [
          "Expected shallow vs. deep aquifer depth layers",
          "Casing & soft-overburden awareness before drilling",
          "Practical phone support even while your rig is on-site",
        ],
        seoTitle: "Borewell Depth Guidance & Drilling Advisory | Telangana & AP",
        seoDescription:
          "Pre-drilling bore depth guidance and casing planning with Dr. S. Satheesh Kumar across Telangana & AP.",
        status: "published",
        displayOrder: 6,
      },
    ]);
  }

  const equipmentCount = await Equipment.countDocuments();
  if (equipmentCount === 0) {
    await Equipment.insertMany([
      {
        name: "PQWT S500 Groundwater Detector",
        nameTe: "PQWT S500 భూగర్భ జల సర్వే పరికరం",
        slug: "pqwt-s500",
        subtitle: "Multi-channel natural electric field underground water detector",
        description:
          "Field geophysical instrument used to trace hidden subsurface fracture channels and water-bearing zones beneath soil and rock.",
        simpleRoleEn:
          "Measures subtle natural signals underground along a walkover line so we can locate hidden water channels before drilling.",
        simpleRoleTe:
          "పొలం లేదా ఇంటి స్థలంలో లైన్ ప్రకారం పాయింట్లు తనిఖీ చేసి, భూమి లోపల నీటి జాడ లేదా పగుళ్లు ఎక్కడ ఉన్నాయో గుర్తిస్తుంది.",
        depthRange: "Assesses multiple depth zones (as per geology)",
        honestLimits:
          "Reads conductive anomalies and fracture indicators; rocky voids or wet clay can look similar, so geological judgment is essential.",
        honestLimitsTe:
          "బంకమట్టి మరియు నీటి పగుళ్ల మధ్య తేడాను జియాలజీ అవగాహనతో పరిశీలించాలి; ఇది నీరు ఖచ్చితంగా ఉందని 100% హామీ ఇవ్వదు.",
        image: "/images/equipment-field-kit.jpg",
        capabilities: [
          "Traces hidden fracture zones across plots & farms",
          "Compares multiple points along the same ground line",
        ],
        status: "published",
        displayOrder: 1,
      },
      {
        name: "ADMT AX500 Survey Instrument",
        nameTe: "ADMT AX500 జియోఫిజికల్ డిటెక్టర్",
        slug: "admt-ax500",
        subtitle: "Multi-sensor natural field subsurface scanning instrument",
        description:
          "Portable digital field detector designed to map aquifer layer transitions across open farms and hard-rock terrains.",
        simpleRoleEn:
          "Cross-verifies promising underground aquifer channels across wide agricultural fields and residential layouts.",
        simpleRoleTe:
          "పెద్ద పొలాలు మరియు లేఅవుట్‌లలో భూగర్భ నీటి పొరల మార్పులను పరిశీలించి సరైన బోర్ పాయింట్‌ను నిర్ధారించడంలో సహాయపడుతుంది.",
        depthRange: "Configurable multi-depth survey mode",
        honestLimits:
          "Cannot distinguish mineral veins from water without geological context; does not measure exact water output in inches.",
        honestLimitsTe:
          "ఖచ్చితంగా ఎన్ని ఇంచుల నీరు పడుతుందో యంత్రం ముందుగా చెప్పలేదు; భూగర్భ నిర్మాణాన్ని బట్టి అంచనా వేయబడుతుంది.",
        image: "/images/aquifer-network-mapping.jpg",
        capabilities: [
          "Cross-verifies fracture depth indicators",
          "Lightweight for undulating farm terrain",
        ],
        status: "published",
        displayOrder: 2,
      },
      {
        name: "DDR1 Resistivity Unit",
        nameTe: "DDR1 ఎలక్ట్రికల్ రెసిస్టివిటీ మీటర్",
        slug: "ddr1",
        subtitle: "Classic DC electrical resistivity depth-sounding field unit",
        description:
          "Trusted field electrical resistivity instrument used to verify subsurface soil thickness, weathered aquifer zones, and deeper rock layers.",
        simpleRoleEn:
          "Sends a safe low-power signal into the ground to see where soft weathered soil transitions into water-holding rock fractures.",
        simpleRoleTe:
          "భూమిలో ఎలక్ట్రోడ్ల సహాయంతో రాతి పొరల గట్టిదనాన్ని మరియు నీరు నిల్వ ఉండే మెత్తని పొరల లోతును పరిశీలిస్తుంది.",
        depthRange: "Site spacing dependent (evaluated with geology)",
        honestLimits:
          "Requires open ground stretch for cable layout; overhead power lines or metal pipes can disturb readings if not carefully checked.",
        honestLimitsTe:
          "కేబుల్స్ వేయడానికి తగినంత ఖాళీ స్థలం అవసరం; దగ్గరలో కరెంట్ లైన్లు లేదా పైపులు ఉంటే జాగ్రత్తగా పరిశీలించాలి.",
        image: "/images/service-hydrogeology.jpg",
        capabilities: [
          "Separates soft topsoil, weathered zone, and hard bedrock",
          "Ideal cross-check on agricultural farms",
        ],
        status: "published",
        displayOrder: 3,
      },
      {
        name: "Pool Finder Detector",
        nameTe: "పూల్ ఫైండర్ వాటర్ డిటెక్టర్",
        slug: "pool-finder-detector",
        subtitle: "Multi-point conductive anomaly & local field comparator",
        description:
          "Compact secondary survey tool used alongside primary detectors during local point verification inside house plots and constrained sites.",
        simpleRoleEn:
          "Used to refine the exact peg spot once the main underground water zone in a plot or farm is narrowed down.",
        simpleRoleTe:
          "ప్రధాన సర్వేలో గుర్తించిన జోన్‌లో ఖచ్చితమైన పాయింట్‌ను మరోసారి తనిఖీ చేయడానికి ఉపయోగించే సహాయక పరికరం.",
        depthRange: "Short-range verification support",
        honestLimits:
          "Always used only as supporting check alongside main geophysical instruments and surface geology assessment.",
        honestLimitsTe:
          "ఇది కేవలం ప్రధాన పరికరాలకు సహాయక పరిశీలనగా మాత్రమే ఉపయోగించబడుతుంది.",
        image: "/images/about-team-fieldwork.jpg",
        capabilities: ["Fast checks in tight residential setbacks"],
        status: "published",
        displayOrder: 4,
      },
    ]);
  }

  const galleryCount = await Gallery.countDocuments();
  if (galleryCount === 0) {
    await Gallery.insertMany([
      {
        title: "Subsurface Aquifer Cutaway & Farm Survey",
        titleTe: "వ్యవసాయ పొలంలో భూగర్భ జల పొరల సర్వే",
        mediaType: "image",
        imageUrl: "/images/aquifer-hero-cutaway.jpg",
        category: "Farm",
        caption: "Revealing deep fracture aquifers and flowing groundwater streams beneath farmland.",
        captionTe: "రైతు పొలం అడుగున ప్రవహించే భూగర్భ జల పాయలను గుర్తించే శాస్త్రీయ సర్వే.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 1,
      },
      {
        title: "Underground Aquifer Network Mapping",
        titleTe: "భూగర్భ జల నెట్‌వర్క్ మ్యాపింగ్",
        mediaType: "image",
        imageUrl: "/images/aquifer-network-mapping.jpg",
        category: "Real Estate",
        caption: "Tracing interconnected subsurface water channels across plots and layouts.",
        captionTe: "వెంచర్లు మరియు ప్లాట్ల అడుగున ఉన్న భూగర్భ నీటి మార్గాల గుర్తింపు.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 2,
      },
      {
        title: "Precision Borewell Aquifer Tapping",
        titleTe: "ఖచ్చితమైన బోర్ పాయింట్ & నీటి పొర",
        mediaType: "image",
        imageUrl: "/images/aquifer-borewell-tapping.jpg",
        category: "Success Water",
        caption: "Targetting deep pressurized rock-fracture water streams; upload real site flow videos via Admin.",
        captionTe: "లోతైన రాతి పగుళ్లలోని నీటి పాయను లక్ష్యంగా చేసుకుని బోర్ పాయింట్ మార్కింగ్.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 3,
      },
      {
        title: "Residential House Plot Inspection",
        titleTe: "ఇంటి స్థలంలో బోర్ పాయింట్ తనిఖీ",
        mediaType: "image",
        imageUrl: "/images/service-residential-plot.jpg",
        category: "House",
        caption: "Checking drillable corners and setback clearances inside a house plot.",
        captionTe: "ఇంటి నిర్మాణానికి ముందు ప్లాట్‌లో ఉత్తమ పాయింట్ పరిశీలన.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 4,
      },
      {
        title: "Geophysical Survey Instruments Kit",
        titleTe: "భూగర్భ జల సర్వే పరికరాలు",
        mediaType: "image",
        imageUrl: "/images/equipment-field-kit.jpg",
        category: "Instruments",
        caption: "Portable sensors used as tools to detect hidden groundwater channels.",
        captionTe: "భూగర్భ జలాలను గుర్తించడానికి ఉపయోగించే ఆధునిక సర్వే పరికరాలు.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 5,
      },
      {
        title: "Hydrogeological Terrain Observation",
        titleTe: "భూగర్భ శాస్త్ర ఫీల్డ్ పరిశీలన",
        mediaType: "image",
        imageUrl: "/images/service-hydrogeology.jpg",
        category: "Farm",
        caption: "Geological formation and slope evaluation prior to drilling point confirmation.",
        captionTe: "బోర్ వేసే ముందు భూమి వాలు మరియు రాతి పొరల పరిశీలన.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 6,
      },
    ]);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.create({
      title: "Sample Field Project Slot (Edit & Publish in Admin)",
      titleTe: "నమూనా ప్రాజెక్ట్ స్లాట్ (అడ్మిన్‌లో మార్చి ప్రచురించండి)",
      slug: "sample-field-project-slot",
      category: "Farm",
      projectType: "Farm",
      description:
        "Upload verified previous fieldwork details, village/district location, year, and observed outcome in Admin -> Projects before publishing.",
      descriptionTe:
        "మీరు గతంలో చేసిన నిజమైన సర్వేల వివరాలు, ఊరు, జిల్లా మరియు ఫలితాన్ని అడ్మిన్‌లో చేర్చి ప్రచురించండి.",
      location: "Telangana / AP District",
      district: "Warangal",
      result: "Pending admin verification",
      year: "2026",
      equipmentUsed: ["PQWT S500"],
      images: [{ url: "/images/aquifer-hero-cutaway.jpg", caption: "Upload verified field photo" }],
      isVerified: false,
      status: "draft",
    });
  }

  const storyCount = await SuccessStory.countDocuments();
  if (storyCount === 0) {
    await SuccessStory.create({
      title: "Upload Real Farmer Borewell Story in Admin",
      titleTe: "నిజమైన రైతు బోర్ విజయ గాథను అడ్మిన్‌లో చేర్చండి",
      village: "Sample Village",
      mandal: "Sample Mandal",
      district: "Warangal",
      landType: "Farm",
      farmerName: "",
      permissionGranted: false,
      depthFound: "Update depth in Admin",
      waterYield: "Update yield in Admin",
      beforeSurveyNote: "Earlier uncertainty on where to drill across open land.",
      beforeSurveyNoteTe: "పొలంలో ఎక్కడ బోర్ వేయాలో తెలియని పరిస్థితి.",
      pointMarkedNote: "Site scanned and primary bore point marked after geology review.",
      pointMarkedNoteTe: "పరికరాలతో సర్వే చేసి బలమైన పగులు ఉన్న చోట పాయింట్ మార్క్ చేయడం జరిగింది.",
      outcomeNote: "Upload real bore water flowing photo/video after farmer permission.",
      outcomeNoteTe: "రైతు అనుమతితో అసలైన నీరు పడిన ఫోటో లేదా వీడియోను ఇక్కడ అప్‌లోడ్ చేయండి.",
      mediaType: "image",
      mediaUrl: "/images/aquifer-borewell-tapping.jpg",
      year: "2026",
      isVerified: false,
      status: "draft",
      displayOrder: 1,
    });
  }

  const faqCount = await FAQ.countDocuments();
  if (faqCount === 0) {
    await FAQ.insertMany([
      {
        question: "How accurate is a scientific bore point survey?",
        questionTe: "శాస్త్రీయ బోర్ పాయింట్ సర్వే ఎంతవరకు ఖచ్చితంగా ఉంటుంది?",
        answer:
          "Modern geophysical instruments combined with geological knowledge significantly improve your chances of hitting underground fracture zones compared to blind guesswork. It narrows down the strongest spots on your land.",
        answerTe:
          "అనుభవజ్ఞులైన జియాలజీ సలహాతో ఆధునిక సర్వే పరికరాలను ఉపయోగించడం వల్ల ఊహాజనితంగా బోర్ వేసే కంటే నీటి పొరలు తగిలే అవకాశం చాలా మెరుగవుతుంది.",
        category: "Accuracy",
        status: "published",
        displayOrder: 1,
      },
      {
        question: "Do you guarantee water availability 100%?",
        questionTe: "బోరు వేస్తే 100% నీరు ఖచ్చితంగా పడుతుందని హామీ ఇస్తారా?",
        answer:
          "No honest scientist can give an absolute 100% guarantee. Groundwater depends on natural underground rock formations, rainfall recharge, and fracture networks. Our survey is a scientific assessment to locate the best possible point on your land.",
        answerTe:
          "భూగర్భ జల లభ్యత పూర్తిగా సహజ భూగర్భ రాతి పొరలపై ఆధారపడి ఉంటుంది. కాబట్టి ఎవరూ 100% ఖచ్చితమైన హామీ ఇవ్వలేరు. మీ భూమిలో నీటి జాడ ఎక్కువగా ఉన్న అత్యుత్తమ పాయింట్‌ను శాస్త్రీయంగా గుర్తించి సూచించడమే మా బాధ్యత.",
        category: "Policy",
        status: "published",
        displayOrder: 2,
      },
      {
        question: "How deep should the borewell be drilled? Do you give depth guidance?",
        questionTe: "బోరు ఎంత లోతు వేయాలో మీరు సూచన ఇస్తారా?",
        answer:
          "Yes. During the onsite field survey, we evaluate rock transition zones and share a practical expected depth range along with soft soil/casing awareness before your drilling rig arrives.",
        answerTe:
          "అవును. ఫీల్డ్ సర్వే సమయంలో భూమి లోపలి రాతి పొరల మార్పులను పరిశీలించి, సుమారు ఎంత లోతులో నీటి జాడ రావచ్చో మరియు కేసింగ్ పైపు ఎంత అవసరం ఉంటుందో స్పష్టంగా చెప్తాము.",
        category: "Depth",
        status: "published",
        displayOrder: 3,
      },
      {
        question: "How long does an onsite borewell survey take?",
        questionTe: "మా స్థలానికి వచ్చి సర్వే చేయడానికి ఎంత సమయం పడుతుంది?",
        answer:
          "A standard house plot typically takes 45 to 60 minutes. Open agricultural farms or large venture layouts usually take 1.5 to 3 hours depending on acreage and terrain.",
        answerTe:
          "సాధారణ ఇంటి స్థలానికి సుమారు 45 నిమిషాల నుండి 1 గంట పడుతుంది. వ్యవసాయ పొలాలు లేదా పెద్ద లేఅవుట్‌లకు విస్తీర్ణాన్ని బట్టి 1.5 నుండి 3 గంటల సమయం పడుతుంది.",
        category: "Process",
        status: "published",
        displayOrder: 4,
      },
      {
        question: "What is the price of a bore point survey?",
        questionTe: "బోర్ పాయింట్ సర్వే చేయించడానికి ధర ఎంత ఉంటుంది?",
        answer:
          "Survey charges depend on land type (house plot vs. farmland vs. layout) and travel distance from our survey hub. Please call Dr. S. Satheesh Kumar (8125376626) or K. Ramesh (9949567557) for an honest upfront quote.",
        answerTe:
          "స్థలం రకం (ఇంటి ప్లాట్, పొలం లేదా వెంచర్) మరియు దూరాన్ని బట్టి సర్వే ఫీజు ఉంటుంది. ఖచ్చితమైన ధర కోసం దయచేసి 8125376626 లేదా 9949567557 నంబర్లకు కాల్ చేయండి.",
        category: "Pricing",
        status: "published",
        displayOrder: 5,
      },
      {
        question: "Do you travel across all districts in Telangana and Andhra Pradesh?",
        questionTe: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని అన్ని జిల్లాలకు వస్తారా?",
        answer:
          "Yes, our field survey team travels across Telangana and Andhra Pradesh districts including Warangal, Karimnagar, Khammam, Nalgonda, Nizamabad, Hyderabad, Vijayawada, Guntur, Tirupati, Kurnool, and surrounding rural mandals.",
        answerTe:
          "అవును. వరంగల్, కరీంనగర్, ఖమ్మం, నల్గొండ, నిజామాబాద్, హైదరాబాద్, విజయవాడ, గుంటూరు, తిరుపతి, కర్నూలు సహా తెలంగాణ & ఆంధ్రప్రదేశ్‌లోని అన్ని జిల్లాలకు మరియు గ్రామాలకు వచ్చి సర్వే చేస్తాము.",
        category: "Coverage",
        status: "published",
        displayOrder: 6,
      },
      {
        question: "We already have a failed or dry borewell. Can you re-check our land?",
        questionTe: "మా పొలంలో గతంలో బోరు ఫెయిల్ అయింది. మీరు మళ్ళీ సర్వే చేసి సహాయం చేయగలరా?",
        answer:
          "Yes. We review your old bore depth and rock history first, then scan fresh lines across other sections of your land to locate better fracture alignments or give honest guidance.",
        answerTe:
          "తప్పకుండా. ముందుగా గత బోరు లోతు మరియు రాతి పొరల వివరాలు తెలుసుకొని, మీ భూమిలో మిగిలిన ప్రాంతాల్లో కొత్త నీటి పగుళ్లు ఎక్కడ ఉన్నాయో మళ్ళీ పరిశీలిస్తాము.",
        category: "Failed Bore",
        status: "published",
        displayOrder: 7,
      },
      {
        question: "Which season is best for conducting a groundwater survey?",
        questionTe: "బోర్ పాయింట్ సర్వే చేయించుకోవడానికి ఏ సీజన్ మంచిది?",
        answer:
          "Surveys can be done in any season. Conducting a survey in late winter or summer is especially helpful because superficial moisture has dried up and deeper sustained water-bearing zones stand out clearly.",
        answerTe:
          "సంవత్సరంలో ఎప్పుడైనా సర్వే చేయించుకోవచ్చు. అయితే ఎండాకాలం లేదా వేసవి ముందు సమయం చాలా మంచిది, ఎందుకంటే పైపైన ఉండే తాత్కాలిక తేమ తగ్గి, శాశ్వత నీటి పొరలు స్పష్టంగా తెలుస్తాయి.",
        category: "Timing",
        status: "published",
        displayOrder: 8,
      },
      {
        question: "What report or guidance do I receive after the survey?",
        questionTe: "సర్వే పూర్తయిన తర్వాత మాకు ఎలాంటి రిపోర్ట్ ఇస్తారు?",
        answer:
          "On-site, we mark the selected primary and alternative bore points physically on the ground, brief you face-to-face in simple Telugu or English, and share expected depth range & drilling guidance summary on WhatsApp.",
        answerTe:
          "స్థలంలోనే గుర్తించిన ప్రధాన మరియు ప్రత్యామ్నాయ బోర్ పాయింట్లను మార్క్ చేసి చూపిస్తాము. సుమారు లోతు మరియు డ్రిల్లింగ్ సూచనలను మీకు సులభమైన తెలుగులో వివరించి వాట్సాప్‌లో రిపోర్ట్ అందిస్తాము.",
        category: "Report",
        status: "published",
        displayOrder: 9,
      },
    ]);
  }
}
