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
      businessHours: "Monday – Sunday: 9:00 AM – 7:00 PM",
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
        fieldPhotoUrl: "/images/hero-indian-survey.jpg",
        successVideoUrl: "",
        instrumentPhotoUrl: "/images/equipment-field-kit.jpg",
      },
      heroSlides: [
        {
          id: "deccan-aquifer-strata",
          mediaType: "image",
          url: "/images/hero-deccan-aquifer.jpg",
          posterUrl: "",
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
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
          publicId: "",
          label: "Marked Plot Bore Point",
          labelTe: "మార్క్ చేసిన ప్లాట్ పాయింట్",
          alt: "Surveyed residential plot showing physically marked borewell drilling point",
          durationSeconds: 6,
          displayOrder: 9,
          isActive: true,
        },
      ],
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
        title: "Agricultural Farmland Bore Point Survey",
        titleTe: "వ్యవసాయ పొలంలో బోర్ పాయింట్ సర్వే",
        mediaType: "image",
        imageUrl: "/images/service-agricultural-land.jpg",
        category: "Agricultural Land",
        caption: "Open agricultural land evaluation before selecting an irrigation borewell spot.",
        captionTe: "పొలంలో బోర్ పాయింట్ ఎంపికకు ముందు భూమి పరిశీలన.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 1,
      },
      {
        title: "On-Site Field Survey Line Setup",
        titleTe: "క్షేత్రస్థాయి సర్వే పరిశీలన",
        mediaType: "image",
        imageUrl: "/images/hero-field-survey.jpg",
        category: "Field Survey Activities",
        caption: "Measuring subsurface readings across the selected survey line on site.",
        captionTe: "స్థలంలో సర్వే పరికరాలతో భూగర్భ జల పరీక్ష.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 2,
      },
      {
        title: "Survey Instruments Field Kit",
        titleTe: "భూగర్భ జల సర్వే పరికరాల కిట్",
        mediaType: "image",
        imageUrl: "/images/equipment-field-kit.jpg",
        category: "Survey Instruments",
        caption: "Portable geophysical instruments used during on-site groundwater detection.",
        captionTe: "బోర్ పాయింట్ సర్వేలో ఉపయోగించే ఆధునిక పరికరాలు.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 3,
      },
      {
        title: "Survey Team Terrain & Boundary Review",
        titleTe: "ఫీల్డ్ టీమ్ & భూమి హద్దుల పరిశీలన",
        mediaType: "image",
        imageUrl: "/images/about-team-fieldwork.jpg",
        category: "Team / Professionals",
        caption: "Inspecting property access, slope, and site clearance before point marking.",
        captionTe: "రిగ్ వాహనం వచ్చే మార్గం మరియు స్థల పరిస్థితుల పరిశీలన.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 4,
      },
      {
        title: "Residential Plot Survey Inspection",
        titleTe: "ఇంటి స్థలంలో బోర్ పాయింట్ తనిఖీ",
        mediaType: "image",
        imageUrl: "/images/service-residential-plot.jpg",
        category: "Field Survey Activities",
        caption: "Inspecting residential plots while keeping structural setbacks safe.",
        captionTe: "ఇంటి నిర్మాణానికి ముందు ప్లాట్‌లో ఉత్తమ పాయింట్ పరిశీలన.",
        isPlaceholder: true,
        status: "published",
        displayOrder: 5,
      },
      {
        title: "Geological Rock & Formation Check",
        titleTe: "రాతి పొరల భూగర్భ పరిశీలన",
        mediaType: "image",
        imageUrl: "/images/service-hydrogeology.jpg",
        category: "Completed Fieldwork",
        caption: "Evaluating terrain formations and rock transitions during field work.",
        captionTe: "బోరు వేసే ముందు రాతి పొరలు మరియు భూమి వాలు పరిశీలన.",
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
        question: "What is a bore point survey?",
        questionTe: "బోర్ పాయింట్ సర్వే అంటే ఏమిటి?",
        answer:
          "A bore point survey is a systematic pre-drilling site assessment using suitable surveying instruments and field observations to identify promising locations before drilling a borewell.",
        answerTe:
          "బోరు వేసే ముందు సరైన సర్వే పరికరాలు మరియు క్షేత్ర పరిశీలన ద్వారా అనుకూలమైన స్థలాన్ని గుర్తించే శాస్త్రీయ విధానమే బోర్ పాయింట్ సర్వే.",
        category: "Basics",
        status: "published",
        displayOrder: 1,
      },
      {
        question: "Why should I conduct a survey before drilling a borewell?",
        questionTe: "బోరు వేసే ముందు సర్వే ఎందుకు చేయించుకోవాలి?",
        answer:
          "Drilling a borewell involves significant expense. Conducting a survey beforehand helps farmers and homeowners evaluate subsurface conditions and select an informed drilling spot rather than relying on guesswork.",
        answerTe:
          "బోరు డ్రిల్లింగ్‌కు ఎక్కువ ఖర్చు అవుతుంది. ముందుగా సర్వే చేయించడం వల్ల ఊహాజనితంగా కాకుండా భూగర్భ పరిస్థితులను పరిశీలించి సరైన నిర్ణయం తీసుకోవచ్చు.",
        category: "Benefits",
        status: "published",
        displayOrder: 2,
      },
      {
        question: "Can you conduct surveys on agricultural land?",
        questionTe: "వ్యవసాయ పొలాలకు బోర్ పాయింట్ సర్వే చేస్తారా?",
        answer:
          "Yes. We provide bore point surveys for open farmlands, orchards, and agricultural properties across Telangana and Andhra Pradesh to help locate suitable points for irrigation.",
        answerTe:
          "అవును. తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని వ్యవసాయ పొలాలు, పండ్ల తోటలు మరియు సాగు భూములకు మేము బోర్ పాయింట్ సర్వే సేవలు అందిస్తాము.",
        category: "Services",
        status: "published",
        displayOrder: 3,
      },
      {
        question: "Which areas do you serve?",
        questionTe: "మీరు ఏయే ప్రాంతాలలో సర్వే సేవలు అందిస్తారు?",
        answer:
          "We serve agricultural, residential, and commercial sites across Telangana and Andhra Pradesh, subject to schedule and site availability. Please contact us to confirm availability in your village or district.",
        answerTe:
          "మేము తెలంగాణ మరియు ఆంధ్రప్రదేశ్ అంతటా గ్రామ స్థాయి నుండి నగరాల వరకు సర్వే సేవలు అందిస్తాము. మీ ప్రాంతంలో లభ్యత కోసం దయచేసి సంప్రదించండి.",
        category: "Coverage",
        status: "published",
        displayOrder: 4,
      },
      {
        question: "How can I book a survey?",
        questionTe: "సర్వేను ఎలా బుక్ చేసుకోవాలి?",
        answer:
          "You can submit your details in the Survey Booking Form on this page or call us directly using the Call Now button to confirm your land location and preferred date.",
        answerTe:
          "ఈ పేజీలోని బుకింగ్ ఫారమ్ ద్వారా మీ వివరాలు పంపవచ్చు లేదా 'కాల్ చేయండి' బటన్ ద్వారా నేరుగా ఫోన్ చేసి సర్వే బుక్ చేసుకోవచ్చు.",
        category: "Booking",
        status: "published",
        displayOrder: 5,
      },
      {
        question: "How long does a survey take?",
        questionTe: "సర్వే చేయడానికి ఎంత సమయం పడుతుంది?",
        answer:
          "The time required depends on property size, terrain layout, and survey scope. Our team shares expected timing transparently after reviewing your location details.",
        answerTe:
          "స్థల విస్తీర్ణం మరియు భూమి పరిస్థితులను బట్టి సర్వే సమయం మారుతుంది. మీ వివరాలను బట్టి మా టీమ్ ముందే స్పష్టమైన సమయాన్ని తెలియజేస్తుంది.",
        category: "Process",
        status: "published",
        displayOrder: 6,
      },
      {
        question: "What information should I provide before booking?",
        questionTe: "బుకింగ్ చేసే ముందు ఎలాంటి వివరాలు ఇవ్వాలి?",
        answer:
          "Please share your name, mobile number, district, village or area name, and whether the requirement is for agricultural land, a residential plot, or a commercial site.",
        answerTe:
          "మీ పేరు, మొబైల్ నంబర్, జిల్లా, గ్రామం లేదా ప్రాంతం మరియు భూమి రకం (పొలం, ఇల్లు లేదా వాణిజ్య స్థలం) వివరాలు తెలియజేయాలి.",
        category: "Booking",
        status: "published",
        displayOrder: 7,
      },
      {
        question: "Do you visit the location for the survey?",
        questionTe: "మీరు మా స్థలానికి నేరుగా వచ్చి సర్వే చేస్తారా?",
        answer:
          "Yes. Our survey team visits your property in person with the appropriate instruments to inspect the site and explain our findings directly to you.",
        answerTe:
          "అవును. మా సర్వే టీమ్ సంబంధిత పరికరాలతో మీ స్థలానికి నేరుగా వచ్చి పరిశీలించి, ఫలితాలను మీకు స్పష్టంగా వివరిస్తుంది.",
        category: "Process",
        status: "published",
        displayOrder: 8,
      },
    ]);
  }
}
