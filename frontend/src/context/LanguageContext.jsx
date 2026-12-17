import React, { createContext, useContext, useEffect, useState } from "react";

const DICTIONARY = {
  en: {
    langCode: "en",
    nav: {
      home: "Home",
      services: "Services",
      successStories: "Success Stories",
      about: "About",
      instruments: "Instruments",
      howItWorks: "How It Works",
      faq: "FAQ",
      contact: "Contact",
      callNow: "Call Now",
      whatsappNow: "WhatsApp Now",
      bookSurvey: "Book Survey",
    },
    hero: {
      badge: "Telangana & Andhra Pradesh • Guidance by Assistant Professor (Geology)",
      teluguHeadline: "బోరు వేసే ముందు, సరైన పాయింట్ తెలుసుకోండి",
      headline: "Find the Right Bore Point Before You Drill",
      subtitle:
        "We reveal hidden underground aquifers, water-table layers, and flowing subsurface channels for farmers, houses, and real estate across Telangana & Andhra Pradesh.",
      callNow: "Call Now",
      whatsappNow: "WhatsApp Now",
      bookSurvey: "Book a Survey",
      servingLabel: "Serving all districts across Telangana & Andhra Pradesh",
      slideLabels: ["Aquifer Cutaway View", "Borewell Tapping Aquifer", "Subsurface Water Network"],
    },
    trust: {
      guidanceBadge: "Guidance by Assistant Professor (Geology)",
      surveysCompleted: "Surveys Completed",
      successRate: "Success Rate",
      districtsCovered: "Districts Covered",
      yearsExperience: "Years Experience",
      editableNote: "Updated via Admin",
      tgApScope: "Telangana & AP",
      fieldDriven: "Science + Field Data",
    },
    services: {
      label: "Our Survey Services",
      title: "Practical Bore Point Surveys for Every Need",
      subtitle:
        "Clear, honest field assessment revealing underground water zones using sensors and geology guidance — zero technical confusion.",
      whoForLabel: "Ideal for:",
      bookAction: "Book Survey",
      detailsAction: "View Details",
      allTitle: "All Bore Point & Groundwater Survey Services",
      allSubtitle:
        "Serving farmers, house builders, venture promoters, and industries across Telangana & Andhra Pradesh.",
    },
    stories: {
      label: "Bore Water Outcomes",
      title: "Verified Field Success Stories & Videos",
      subtitle:
        "Real site progression: Before Survey → Marked Point → Flowing Borewell Result across Telangana & AP.",
      beforeLabel: "Before Survey",
      markedLabel: "Point Marked",
      outcomeLabel: "Water Outcome",
      depthLabel: "Depth Found",
      yieldLabel: "Water Yield",
      permissionPrefix: "Published with owner consent",
      emptyTitle: "Real Farmer Bore Water Videos & Photos Slot",
      emptyBody:
        "We never invent farmer names or fake yield numbers. Verified field photos and borewater flowing videos with village, mandal, district, and owner permission appear here once uploaded via Admin -> Success Stories.",
      emptyAction: "View Survey Process",
    },
    about: {
      label: "Geological Expertise & Field Team",
      title: "Guidance Led by Academic Geology & Dedicated Field Coordinators",
      subtitle:
        "Combining geological education and real field sensors to map hidden aquifers and help farmers and homeowners make safer drilling decisions.",
      qualLabel: "Academic Qualification",
      expLabel: "Field Focus",
      prevWorksLabel: "Survey Experience",
      researchLabel: "Terrain Specialization",
      callDr: "Call Dr. S. Satheesh Kumar",
      callRamesh: "Call K. Ramesh",
      waText: "WhatsApp",
    },
    projects: {
      label: "Previous Works & Coverage",
      title: "Projects & Districts Covered in Telangana & AP",
      subtitle:
        "Click any Telangana or Andhra Pradesh district below to view local survey info and request an onsite visit.",
      tgTitle: "Telangana Districts",
      apTitle: "Andhra Pradesh Districts",
      emptyProjectsTitle: "Verified Project Case Records",
      emptyProjectsDesc:
        "Completed project logs (farm, house, layout, industry) appear here as soon as they are verified and published in Admin -> Projects.",
    },
    instruments: {
      label: "Instruments Are Our Tools — Water Is The Hero",
      title: "Tools Used to Reveal Hidden Underground Water",
      subtitle:
        "Sensors, resistivity units, and geological mapping work together to trace subsurface water streams beneath your farm or plot.",
      whatItDoes: "How It Finds Water",
      depthRangeLabel: "Depth Capability",
      limitsLabel: "Honest Scientific Limits",
    },
    howItWorks: {
      label: "Simple 5-Step Process",
      title: "How Your Bore Point Survey Works",
      subtitle: "From your first phone call to mapping underground water and advising drilling depth.",
      steps: [
        {
          step: "01",
          title: "Call or WhatsApp Us",
          desc: "Speak directly with Dr. S. Satheesh Kumar (8125376626) or K. Ramesh (9949567557) about your land.",
        },
        {
          step: "02",
          title: "Share Village, Location & Land Details",
          desc: "Send your village, mandal, district, land type (farm/house/plot), and Google Maps pin on WhatsApp.",
        },
        {
          step: "03",
          title: "Onsite Aquifer & Channel Scan",
          desc: "Our team visits your site with sensors to trace hidden underground water fractures beneath your soil.",
        },
        {
          step: "04",
          title: "Best Point Marking & Depth Guidance",
          desc: "We mark primary & alternative bore spots physically on the ground and advise expected aquifer depth range.",
        },
        {
          step: "05",
          title: "Drilling Guidance & Summary Report",
          desc: "Receive clear simple guidance & WhatsApp report so you and your borewell driller drill with confidence.",
        },
      ],
    },
    sampleReport: {
      badge: "SAMPLE REPORT / నమూనా రిపోర్ట్",
      title: "What You Receive After the Survey",
      subtitle:
        "Below is an illustrative Sample Report format showing the practical details shared after inspecting your property (actual numbers come strictly from onsite readings).",
      pointLabel: "Marked Point Status",
      pointValue: "Point #1 Primary & Point #2 Backup Marked on Soil",
      depthLabel: "Illustrative Target Depth Range",
      depthValue: "Example: Check at 220–260 ft & 380–440 ft fracture zones",
      yieldLabel: "Expected Yield Note (Illustrative)",
      yieldValue: "Moderate-to-good fracture indication (Actual yield varies by rock)",
      seasonLabel: "Best Survey / Drilling Window",
      seasonValue: "Late Winter / Summer preferred for sustained deeper zone clarity",
      costLabel: "Estimated Drilling Cost Guidance",
      costValue: "Varies by depth, casing pipe gauge & local rig rates per foot",
      sampleWarning:
        "Disclaimer: Figures shown above are only a sample format template. True readings and point advisories are delivered only after onsite physical survey.",
    },
    pricing: {
      label: "Transparent Fee & Policies",
      title: "Fair Pricing & Customer-Friendly Terms",
      startingLabel: "Starting Survey Charge",
      travelLabel: "Travel Allowance by Distance",
      includedLabel: "What Is Included in Your Visit",
      paymentLabel: "Payment Terms",
      rescheduleLabel: "Rescheduling Policy",
    },
    testimonials: {
      label: "Farmer & Owner Reviews",
      title: "Verified Customer Experiences",
      subtitle: "Authentic feedback from property owners across Telangana and Andhra Pradesh.",
      googleBtn: "View Google Reviews",
      emptyTitle: "Real Customer Feedback Published After Verification",
      emptyDesc:
        "We strictly do not show fake stars or invented customer quotes. Verified reviews and farmer videos are added directly from the Admin Dashboard.",
    },
    gallery: {
      label: "Aquifer Visuals, Photos & Videos",
      title: "Subsurface Water & Field Gallery",
      subtitle: "Explore aquifer cutaways, farm, house plot, real estate layout, bore water flow, and instrument visuals.",
      filters: ["All", "Farm", "House", "Real Estate", "Success Water", "Instruments"],
    },
    faq: {
      label: "Common Questions Answered Honestly",
      title: "Frequently Asked Questions",
      subtitle: "Straightforward answers on accuracy, guarantees, bore depth, charges, and failed bore re-checks.",
    },
    booking: {
      label: "Book Onsite Survey",
      title: "Book a Bore Point Survey Today",
      subtitle:
        "Fill your village & land details below to save your booking directly, or message our team right away on WhatsApp or Phone.",
      formTitle: "Site Survey Booking Form",
      nameLabel: "Full Name *",
      namePlaceholder: "Enter your name",
      phoneLabel: "Phone Number *",
      phonePlaceholder: "10-digit mobile number",
      villageLabel: "Village / Area *",
      villagePlaceholder: "e.g., Geesugonda",
      mandalLabel: "Mandal *",
      mandalPlaceholder: "e.g., Parkal",
      districtLabel: "District *",
      districtPlaceholder: "Select or type district",
      landTypeLabel: "Land Type *",
      landTypes: ["Farm", "House", "Plot", "Industry"],
      landSizeLabel: "Land Size (Optional)",
      landSizePlaceholder: "e.g., 3 Acres or 200 Sq. Yards",
      preferredDateLabel: "Preferred Survey Date",
      mapPinLabel: "Location Pin / Google Maps Link (Optional)",
      mapPinPlaceholder: "Paste Google Maps link if available",
      messageLabel: "Additional Details",
      messagePlaceholder: "Share existing bore details, crops, or drilling urgency",
      submitBtn: "Book Survey Now",
      submittingBtn: "Saving Booking...",
      sendWhatsappBtn: "Send via WhatsApp",
      successTitle: "Booking Recorded! Our Team Will Call You Soon",
      hoursLabel: "Working Hours",
      responseLabel: "Expected Response Time",
      areasLabel: "Service Coverage",
      mapTitle: "Telangana & Andhra Pradesh Field Operations",
    },
    footer: {
      quickLinks: "Quick Links",
      legalTitle: "Policies",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      contactsTitle: "Direct Survey Contacts",
      areasTitle: "Coverage States & Districts",
      disclaimerHeading: "Honest Scientific Disclaimer:",
    },
  },
  te: {
    langCode: "te",
    nav: {
      home: "హోమ్",
      services: "సేవలు",
      successStories: "విజయ గాథలు",
      about: "మా గురించి",
      instruments: "పరికరాలు",
      howItWorks: "ఎలా చేస్తాము",
      faq: "సందేహాలు",
      contact: "సంప్రదించండి",
      callNow: "కాల్ చేయండి",
      whatsappNow: "వాట్సాప్",
      bookSurvey: "సర్వే బుక్ చేయండి",
    },
    hero: {
      badge: "తెలంగాణ & ఆంధ్రప్రదేశ్ • అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ) మార్గదర్శకత్వం",
      teluguHeadline: "బోరు వేసే ముందు, సరైన పాయింట్ తెలుసుకోండి",
      headline: "భూమి లోపల దాగి ఉన్న నీటి పొరలను స్పష్టంగా గుర్తిస్తాము",
      subtitle:
        "తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని రైతులు, ఇంటి ఓనర్లు, వెంచర్లు మరియు పరిశ్రమల కోసం భూగర్భ జల పాయలను గుర్తించి సరైన బోర్ పాయింట్ చూపిస్తాము.",
      callNow: "ఇప్పుడే కాల్ చేయండి",
      whatsappNow: "వాట్సాప్ చేయండి",
      bookSurvey: "సర్వే బుక్ చేయండి",
      servingLabel: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని అన్ని జిల్లాలలో ఫీల్డ్ సర్వే సేవలు",
      slideLabels: ["భూగర్భ జల కట్‌అవే దృశ్యం", "బోరు & నీటి పొర", "భూగర్భ నీటి నెట్‌వర్క్"],
    },
    trust: {
      guidanceBadge: "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ) పర్యవేక్షణ",
      surveysCompleted: "పూర్తయిన సర్వేలు",
      successRate: "విజయ శాతం",
      districtsCovered: "సేవా జిల్లాలు",
      yearsExperience: "అనుభవం (సంవత్సరాలు)",
      editableNote: "అడ్మిన్ ద్వారా అప్‌డేట్",
      tgApScope: "తెలంగాణ & ఏపీ",
      fieldDriven: "శాస్త్రీయ ఫీల్డ్ పరిశీలన",
    },
    services: {
      label: "మా బోర్ సర్వే సేవలు",
      title: "రైతులు మరియు ఇంటి ఓనర్ల కోసం సులభమైన సర్వే సేవలు",
      subtitle:
        "భూమి అడుగున ప్రవహించే నీటి పాయలను గుర్తించి, తెలుగులో స్పష్టంగా వివరిస్తూ సరైన బోర్ పాయింట్ చూపిస్తాము.",
      whoForLabel: "ఎవరికి అవసరం:",
      bookAction: "సర్వే బుక్ చేయండి",
      detailsAction: "పూర్తి వివరాలు",
      allTitle: "తెలంగాణ & ఆంధ్రప్రదేశ్‌లో మా భూగర్భ జల సర్వే సేవలు",
      allSubtitle: "పొలాలు, కొత్త ఇళ్లు, రియల్ ఎస్టేట్ వెంచర్లు మరియు ఫ్యాక్టరీల కోసం ప్రత్యేక సర్వేలు.",
    },
    stories: {
      label: "బోరు నీటి ఫలితాలు",
      title: "విజయవంతమైన బోరు సర్వేలు & నీటి వీడియోలు",
      subtitle: "సర్వేకు ముందు → పాయింట్ గుర్తింపు → బోరులో నీరు పడిన నిజమైన ఫలితాలు.",
      beforeLabel: "సర్వేకు ముందు",
      markedLabel: "గుర్తించిన పాయింట్",
      outcomeLabel: "నీటి ఫలితం",
      depthLabel: "నీరు పడిన లోతు",
      yieldLabel: "నీటి ప్రవాహం",
      permissionPrefix: "యజమాని అనుమతితో ప్రచురించబడింది",
      emptyTitle: "నిజమైన రైతుల బోర్ నీటి వీడియోలు & ఫోటోల విభాగం",
      emptyBody:
        "మేము ఎట్టి పరిస్థితుల్లోనూ నకిలీ రైతుల పేర్లు లేదా అబద్ధపు లెక్కలు చూపించము. రైతు అనుమతితో నిజమైన గ్రామం, మండలం, జిల్లా, లోతు మరియు బోర్ నీరు పడే వీడియోలను అడ్మిన్ ద్వారా అప్‌లోడ్ చేసిన వెంటనే ఇక్కడ కనిపిస్తాయి.",
      emptyAction: "సర్వే విధానం చూడండి",
    },
    about: {
      label: "జియాలజీ నిపుణులు & ఫీల్డ్ టీమ్",
      title: "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ) మార్గదర్శకత్వం & ఫీల్డ్ కోఆర్డినేటర్లు",
      subtitle:
        "భూగర్భ శాస్త్ర అనుభవంతో భూమి అడుగున ఉన్న నీటి పొరలను గుర్తించి రైతులు మరియు యజమానులు సరైన నిర్ణయం తీసుకునేలా సహాయం చేస్తాము.",
      qualLabel: "విద్యార్హత",
      expLabel: "ఫీల్డ్ అనుభవం",
      prevWorksLabel: "గత సర్వేలు",
      researchLabel: "భూగర్భ పరిశోధన",
      callDr: "డా. ఎస్. సతీష్ కుమార్‌కు కాల్",
      callRamesh: "కె. రమేష్‌కు కాల్",
      waText: "వాట్సాప్",
    },
    projects: {
      label: "గత ప్రాజెక్టులు & సేవా ప్రాంతాలు",
      title: "తెలంగాణ & ఆంధ్రప్రదేశ్ జిల్లాలలో మా ఫీల్డ్ వర్క్",
      subtitle: "మీ జిల్లా పేరుపై క్లిక్ చేసి మీ ప్రాంతంలో సర్వే వివరాలు తెలుసుకోండి.",
      tgTitle: "తెలంగాణ జిల్లాలు",
      apTitle: "ఆంధ్రప్రదేశ్ జిల్లాలు",
      emptyProjectsTitle: "నిర్ధారించబడిన సర్వే ప్రాజెక్టులు",
      emptyProjectsDesc:
        "గతంలో పూర్తి చేసిన పొలం, ఇల్లు, వెంచర్ మరియు పరిశ్రమల సర్వే వివరాలను అడ్మిన్ ద్వారా ధృవీకరించిన తర్వాత ఇక్కడ ప్రదర్శిస్తాము.",
    },
    instruments: {
      label: "పరికరాలు కేవలం సాధనాలు — భూగర్భ నీరే ప్రధానం",
      title: "భూమి లోపలి నీటిని గుర్తించడానికి మేము వాడే పరికరాలు",
      subtitle:
        "ప్రతి పరికరం భూమి అడుగున ఉన్న నీటి పాయలను మరియు రాతి పగుళ్లను గుర్తించడంలో ఎలా సహాయపడుతుందో ఇక్కడ చూడండి.",
      whatItDoes: "ఇది నీటిని ఎలా గుర్తిస్తుంది",
      depthRangeLabel: "పరిశీలించే లోతు",
      limitsLabel: "నిజాయితీగల పరిమితులు",
    },
    howItWorks: {
      label: "5 సులభమైన దశలు",
      title: "బోర్ పాయింట్ సర్వే ఎలా జరుగుతుంది?",
      subtitle: "మీరు ఫోన్ చేసినప్పటి నుండి స్థలంలో పాయింట్ మార్క్ చేసే వరకు పూర్తి ప్రక్రియ.",
      steps: [
        {
          step: "01",
          title: "కాల్ లేదా వాట్సాప్ చేయండి",
          desc: "డా. ఎస్. సతీష్ కుమార్ (8125376626) లేదా కె. రమేష్ (9949567557) గారికి ఫోన్ లేదా వాట్సాప్ చేయండి.",
        },
        {
          step: "02",
          title: "గ్రామం, లొకేషన్ & భూమి వివరాలు పంపండి",
          desc: "మీ ఊరు, మండలం, జిల్లా, భూమి రకం (పొలం/ఇల్లు/వెంచర్) మరియు గూగుల్ మ్యాప్ పిన్ పంపండి.",
        },
        {
          step: "03",
          title: "మీ స్థలానికి వచ్చి ఫీల్డ్ సర్వే చేయడం",
          desc: "మా టీమ్ మీ పొలం లేదా ప్లాట్‌కు నేరుగా వచ్చి ఆధునిక సర్వే పరికరాలతో భూగర్భ నీటి పాయలను పరీక్షిస్తుంది.",
        },
        {
          step: "04",
          title: "ఉత్తమ బోర్ పాయింట్ మార్కింగ్ & లోతు సూచన",
          desc: "నీటి పగుళ్లు ఎక్కువగా ఉన్న ప్రధాన పాయింట్‌ను నేలపై మార్క్ చేసి సుమారు లోతు చెప్తాము.",
        },
        {
          step: "05",
          title: "డ్రిల్లింగ్ మార్గదర్శకత్వం & రిపోర్ట్",
          desc: "మీరు మరియు డ్రిల్లర్ సులభంగా అర్థం చేసుకునేలా తెలుగులో వివరణ మరియు వాట్సాప్ రిపోర్ట్ అందిస్తాము.",
        },
      ],
    },
    sampleReport: {
      badge: "నమూనా రిపోర్ట్ / SAMPLE REPORT",
      title: "సర్వే తర్వాత మీకు అందే రిపోర్ట్ నమూనా",
      subtitle:
        "సర్వే పూర్తయిన తర్వాత మేము ఎలాంటి వివరాలు ఇస్తామో చూడటానికి ఇది ఒక నమూనా మాత్రమే (అసలైన వివరాలు మీ భూమిని పరీక్షించిన తర్వాతే ఇస్తాము).",
      pointLabel: "మార్క్ చేసిన పాయింట్",
      pointValue: "పాయింట్ #1 (ప్రధానం) & పాయింట్ #2 (ప్రత్యామ్నాయం) నేలపై మార్కింగ్",
      depthLabel: "అంచనా లోతు (ఉదాహరణ మాత్రమే)",
      depthValue: "ఉదాహరణ: 220–260 అడుగులు & 380–440 అడుగుల మధ్య నీటి పగుళ్లు",
      yieldLabel: "నీటి లభ్యత అంచనా (నమూనా)",
      yieldValue: "మంచి రాతి పగుళ్ల సంకేతం (నిజమైన నీటి పరిమాణం ప్రకృతిపై ఆధారపడి ఉంటుంది)",
      seasonLabel: "తగిన సమయం",
      seasonValue: "వేసవి ముందు లేదా చలికాలం చివరలో లోతైన పొరలు స్పష్టంగా తెలుస్తాయి",
      costLabel: "డ్రిల్లింగ్ ఖర్చు అంచనా",
      costValue: "లోతు, కేసింగ్ పైపు మరియు స్థానిక రిగ్ ధరలను బట్టి మారుతుంది",
      sampleWarning:
        "గమనిక: పైన చూపినవి కేవలం నమూనా వివరాలు మాత్రమే. అసలైన పాయింట్ మరియు లోతు సూచనలు మీ భూమిపై సర్వే చేసిన తర్వాతే ఇవ్వబడతాయి.",
    },
    pricing: {
      label: "స్పష్టమైన ధరలు & నియమాలు",
      title: "రైతులకు అందుబాటులో సర్వే ఫీజు వివరాలు",
      startingLabel: "సర్వే ప్రారంభ ఛార్జీ",
      travelLabel: "దూరాన్ని బట్టి ప్రయాణ ఖర్చు",
      includedLabel: "సర్వేలో ఏమేమి అందిస్తాము",
      paymentLabel: "చెల్లింపు విధానం",
      rescheduleLabel: "తేదీ మార్పు సదుపాయం",
    },
    testimonials: {
      label: "రైతులు & యజమానుల అభిప్రాయాలు",
      title: "వినియోగదారుల నిజమైన మాటలు",
      subtitle: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లాల నుండి నిజమైన కస్టమర్ల అభిప్రాయాలు.",
      googleBtn: "గూగుల్ రివ్యూలు చూడండి",
      emptyTitle: "ధృవీకరించబడిన కస్టమర్ అభిప్రాయాలు మాత్రమే ప్రదర్శించబడతాయి",
      emptyDesc:
        "నకిలీ రేటింగ్‌లు లేదా కల్పిత అభిప్రాయాలను మేము ప్రదర్శించము. అసలైన రైతులు మరియు యజమానుల అభిప్రాయాలు అడ్మిన్ ద్వారా నిర్ధారించిన తర్వాతే ఇక్కడ కనిపిస్తాయి.",
    },
    gallery: {
      label: "భూగర్భ జల దృశ్యాలు, ఫోటోలు & వీడియోలు",
      title: "సర్వే గ్యాలరీ",
      subtitle: "పొలాలు, ఇళ్ల స్థలాలు, వెంచర్లు, బోర్ నీరు మరియు భూగర్భ జల దృశ్యాలు చూడండి.",
      filters: ["అన్నీ", "Farm", "House", "Real Estate", "Success Water", "Instruments"],
    },
    faq: {
      label: "రైతులు ఎక్కువగా అడిగే సందేహాలు",
      title: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      subtitle: "ఖచ్చితత్వం, హామీ, లోతు, ధరలు మరియు ఫెయిల్ అయిన బోర్ల గురించి నిజాయితీగల సమాధానాలు.",
    },
    booking: {
      label: "ఇప్పుడే సర్వే బుక్ చేయండి",
      title: "మీ భూమికి బోర్ పాయింట్ సర్వే బుక్ చేసుకోండి",
      subtitle:
        "మీ ఊరు మరియు భూమి వివరాలను ఫారంలో నింపండి లేదా నేరుగా వాట్సాప్ / ఫోన్ ద్వారా మమ్మల్ని సంప్రదించండి.",
      formTitle: "బోర్ సర్వే బుకింగ్ ఫారం",
      nameLabel: "మీ పూర్తి పేరు *",
      namePlaceholder: "మీ పేరు రాయండి",
      phoneLabel: "ఫోన్ నంబర్ *",
      phonePlaceholder: "10 అంకెల మొబైల్ నంబర్",
      villageLabel: "గ్రామం / ఏరియా *",
      villagePlaceholder: "ఉదా: గీసుగొండ",
      mandalLabel: "మండలం *",
      mandalPlaceholder: "ఉదా: పరకాల",
      districtLabel: "జిల్లా *",
      districtPlaceholder: "మీ జిల్లా పేరు",
      landTypeLabel: "భూమి రకం *",
      landTypes: ["Farm", "House", "Plot", "Industry"],
      landSizeLabel: "భూమి విస్తీర్ణం (ఐచ్ఛికం)",
      landSizePlaceholder: "ఉదా: 3 ఎకరాలు లేదా 200 గజాలు",
      preferredDateLabel: "సర్వేకు అనుకూలమైన తేదీ",
      mapPinLabel: "లొకేషన్ పిన్ / గూగుల్ మ్యాప్ లింక్ (ఉంటే)",
      mapPinPlaceholder: "గూగుల్ మ్యాప్స్ లింక్ ఉంటే పేస్ట్ చేయండి",
      messageLabel: "అదనపు వివరాలు",
      messagePlaceholder: "పాత బోర్ల వివరాలు లేదా ఇతర సమాచారం రాయండి",
      submitBtn: "సర్వే బుక్ చేయండి",
      submittingBtn: "బుకింగ్ సేవ్ అవుతోంది...",
      sendWhatsappBtn: "వాట్సాప్‌లో పంపండి",
      successTitle: "మీ బుకింగ్ నమోదు అయింది! మా టీమ్ త్వరలోనే కాల్ చేస్తుంది",
      hoursLabel: "పని వేళలు",
      responseLabel: "స్పందన సమయం",
      areasLabel: "సేవా ప్రాంతాలు",
      mapTitle: "తెలంగాణ & ఆంధ్రప్రదేశ్ ఫీల్డ్ సర్వే కేంద్రాలు",
    },
    footer: {
      quickLinks: "త్వరిత లింకులు",
      legalTitle: "నిబంధనలు",
      privacy: "గోప్యతా విధానం (Privacy Policy)",
      terms: "నియమాలు & షరతులు (Terms)",
      contactsTitle: "సంప్రదించాల్సిన నంబర్లు",
      areasTitle: "తెలంగాణ & ఏపీ సేవా జిల్లాలు",
      disclaimerHeading: "నిజాయితీగల శాస్త్రీయ గమనిక:",
    },
  },
};

const LAND_TYPE_LABELS = {
  en: {
    Farm: "Farm / Agricultural Land",
    House: "House / Residential Plot",
    Plot: "Real Estate Layout / Open Plot",
    Industry: "Industry / Commercial Site",
  },
  te: {
    Farm: "వ్యవసాయ పొలం (Farm)",
    House: "ఇంటి స్థలం (House)",
    Plot: "రియల్ ఎస్టేట్ / ప్లాట్ (Plot)",
    Industry: "పరిశ్రమ / వాణిజ్య స్థలం (Industry)",
  },
};

const FILTER_LABELS_TE = {
  All: "అన్నీ",
  Farm: "పొలాలు",
  House: "ఇళ్ల స్థలాలు",
  "Real Estate": "వెంచర్లు",
  "Success Water": "నీటి విజయాలు",
  Instruments: "పరికరాలు",
};

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("gw_lang");
      return saved === "te" ? "te" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === "te" ? "te" : "en";
  }, [lang]);

  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem("gw_lang", next);
    } catch {
      // ignore storage failure in private mode
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: DICTIONARY[lang],
        landTypeLabel: (val) => LAND_TYPE_LABELS[lang]?.[val] || val,
        filterLabel: (val) => (lang === "te" ? FILTER_LABELS_TE[val] || val : val),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
