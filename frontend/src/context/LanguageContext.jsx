import React, { createContext, useContext, useEffect, useState } from "react";

const DICTIONARY = {
  en: {
    langCode: "en",
    nav: {
      home: "Home",
      howItWorks: "How It Works",
      successStories: "Success Stories",
      about: "About",
      contact: "Contact",
      instruments: "Instruments",
      gallery: "Gallery",
      callNow: "Call Now",
      whatsappNow: "WhatsApp",
      bookSurvey: "Book a Survey",
    },
    hero: {
      badge: "Telangana & Andhra Pradesh • Bore Point Survey Service",
      teluguHeadline: "బోరు వేసే ముందు సరైన స్థలం తెలుసుకోండి",
      headline: "Find the Right Place to Drill Your Borewell",
      subtitle:
        "Scientific underground water detection before you drill across Telangana & Andhra Pradesh.",
      callNow: "Call Now for Bore Point Survey",
      bookSurvey: "Book a Survey",
      servingLabel: "Before You Drill a Borewell, Contact Us for a Bore Point Survey.",
      slideLabels: ["Farmland Survey", "Subsurface Aquifer", "Field Inspection"],
    },
    intro: {
      label: "Our Survey Services",
      title: "Looking for a Suitable Bore Point?",
      subtitle:
        "Evaluate underground water layers before calling a drilling rig.",
      items: [
        {
          title: "Agricultural Land Surveys",
          desc: "Pinpoint irrigation bore points across farms, orchards, and open fields.",
        },
        {
          title: "Residential Bore Point Surveys",
          desc: "Safe point checks for house plots keeping rig access and clearances in mind.",
        },
        {
          title: "Commercial Land Surveys",
          desc: "Structured bore point evaluations for layouts, institutions, and industries.",
        },
        {
          title: "Underground Water Detection Guidance",
          desc: "Instrument-backed on-site findings so you drill with clarity, not guesswork.",
        },
      ],
      instrumentsLink: "View Our Instruments",
    },
    howItWorks: {
      label: "Simple 4-Step Process",
      title: "How It Works",
      subtitle: "Planning a New Borewell? Get Your Land Surveyed Before Drilling.",
      cta: "Book Your Survey",
      steps: [
        {
          step: "01",
          title: "Contact Us",
          desc: "Customers contact us and share their location and survey requirements.",
        },
        {
          step: "02",
          title: "Site Visit",
          desc: "Our team visits the location to understand the land and survey requirements.",
        },
        {
          step: "03",
          title: "Survey & Analysis",
          desc: "The survey is conducted using the available instruments and suitable methods.",
        },
        {
          step: "04",
          title: "Survey Report & Guidance",
          desc: "Customers receive survey findings and guidance regarding suitable borewell points.",
        },
      ],
    },
    whyChooseUs: {
      label: "Why Choose Us",
      title: "Honest Guidance Built on Practical Field Surveys",
      subtitle:
        "Serving farmers and homeowners across Telangana & Andhra Pradesh with responsible, site-specific surveying.",
      items: [
        {
          title: "Professional Survey Approach",
          desc: "Structured on-site evaluation tailored to your plot boundaries, terrain, and drilling access.",
        },
        {
          title: "Suitable Survey Methods",
          desc: "Field observations paired with dedicated geophysical instruments selected for site conditions.",
        },
        {
          title: "Agricultural & Residential Experience",
          desc: "Practical experience supporting farm irrigation plots, house sites, and open land layouts.",
        },
        {
          title: "Customer-Friendly Guidance",
          desc: "Clear face-to-face explanations in Telugu and English so landowners and drillers understand every point.",
        },
        {
          title: "Service Across Telangana & Andhra Pradesh",
          desc: "On-site visits coordinated across districts and rural mandals, subject to availability.",
        },
        {
          title: "Informed Drilling Decisions",
          desc: "Focused on helping you choose informed borewell points without exaggerated claims or blind guesswork.",
        },
      ],
    },
    serviceAreas: {
      label: "Service Coverage",
      title: "Serving Telangana & Andhra Pradesh",
      subtitle:
        "We coordinate on-site bore point surveys across Telangana and Andhra Pradesh, subject to schedule and route availability. Contact us to confirm service in your village or district.",
      cta: "Check Survey Availability in Your Area",
    },
    stories: {
      label: "Success Stories",
      title: "Field Survey Records & Customer Experiences",
      subtitle:
        "Verified site records, fieldwork photographs, and customer feedback from Telangana and Andhra Pradesh.",
      beforeLabel: "Before Survey",
      markedLabel: "Point Marked",
      outcomeLabel: "Field Outcome",
      depthLabel: "Depth Noted",
      yieldLabel: "Observed Yield",
      permissionPrefix: "Shared with owner permission",
      viewAll: "View All Success Stories",
      contactCta: "Contact Us",
      emptyTitle: "Verified Field Stories & Photographs",
      emptyBody:
        "We only publish genuine farmer stories, verified locations, and field photographs with owner consent. Contact our team to learn about our recent fieldwork in your region.",
      emptyAction: "Contact Us",
    },
    about: {
      label: "About Us",
      title: "Dedicated to Responsible Bore Point Surveying",
      subtitle:
        "Before you drill a borewell, we combine on-site geological inspection and surveying instruments to guide informed decisions across Telangana and Andhra Pradesh.",
      qualLabel: "Qualification",
      prevWorksLabel: "Survey Focus",
      researchLabel: "Terrain Experience",
      knowMore: "Know More",
      contactUs: "Contact Us",
      waText: "WhatsApp",
    },
    booking: {
      label: "Book a Bore Point Survey",
      title: "Request a Survey Call Today",
      subtitle:
        "Share your location and requirement below to schedule a call from our team, or reach us directly by phone.",
      formTitle: "Survey Booking Form",
      nameLabel: "Customer Name *",
      namePlaceholder: "Enter your full name",
      phoneLabel: "Mobile Number *",
      phonePlaceholder: "10-digit mobile number",
      districtLabel: "District *",
      districtPlaceholder: "Select or enter district",
      villageLabel: "Village / Location *",
      villagePlaceholder: "e.g., Geesugonda, Warangal",
      landTypeLabel: "Survey Requirement *",
      messageLabel: "Additional Details (Optional)",
      messagePlaceholder: "Share land size, crops, or drilling urgency (optional)",
      submitBtn: "Request a Survey Call",
      submittingBtn: "Submitting Request...",
      sendWhatsappBtn: "Send via WhatsApp",
      successTitle: "Request Submitted! Our Survey Team Will Call You Soon",
      hoursLabel: "Working Hours",
      responseLabel: "Response Time",
      areasLabel: "Service Region",
    },
    faq: {
      label: "Common Questions",
      title: "Frequently Asked Questions",
      subtitle: "Clear, honest answers about bore point surveys before you start drilling.",
    },
    footer: {
      quickLinks: "Quick Links",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      contactsTitle: "Direct Contacts",
      areasTitle: "Service Areas",
      disclaimerHeading: "Honest Scientific Notice:",
    },
    testimonials: {
      emptyTitle: "Verified Customer Reviews",
      emptyDesc:
        "We publish genuine feedback from farmers, homeowners, and property owners only after verification. Book a survey or read about our field outcomes.",
      googleBtn: "View Google Reviews",
    },
    sampleReport: {
      badge: "Sample Bore Point Survey Report",
      pointLabel: "Recommended Point",
      pointValue: "Primary Point P1 (with Backup P2)",
      depthLabel: "Expected Depth Range",
      depthValue: "Estimated depth zone based on site geology",
      yieldLabel: "Indicator Assessment",
      yieldValue: "Favorable fracture zone indication (not guaranteed)",
      seasonLabel: "Seasonal Consideration",
      seasonValue: "Assessed for monsoon & dry-season water table shifts",
      costLabel: "Drilling Guidance",
      costValue: "Practical casing & drilling depth advice before rig arrival",
      sampleWarning:
        "This is an illustrative template only. Actual survey findings vary by natural subsurface geology and cannot guarantee water yield.",
    },
  },
  te: {
    langCode: "te",
    nav: {
      home: "హోమ్",
      howItWorks: "ఎలా చేస్తాము",
      successStories: "విజయ గాథలు",
      about: "మా గురించి",
      contact: "సంప్రదించండి",
      instruments: "పరికరాలు",
      gallery: "గ్యాలరీ",
      callNow: "కాల్ చేయండి",
      whatsappNow: "వాట్సాప్",
      bookSurvey: "సర్వే బుక్ చేయండి",
    },
    hero: {
      badge: "తెలంగాణ & ఆంధ్రప్రదేశ్ • బోర్ పాయింట్ సర్వే సేవలు",
      teluguHeadline: "బోరు వేసే ముందు సరైన స్థలం తెలుసుకోండి",
      headline: "మీ భూమిలో బోరు వేయడానికి సరైన పాయింట్ గుర్తించండి",
      subtitle:
        "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ అంతటా వృత్తిపరమైన భూగర్భ జల నిర్ధారణ మరియు బోర్ పాయింట్ సర్వే సేవలు. డ్రిల్లింగ్ ప్రారంభించే ముందు మీ భూమిని సర్వే చేయించుకోండి.",
      callNow: "బోర్ పాయింట్ సర్వే కోసం కాల్ చేయండి",
      bookSurvey: "సర్వే బుక్ చేయండి",
      servingLabel: "బోరు వేసే ముందు, సరైన బోర్ పాయింట్ సర్వే కోసం మమ్మల్ని సంప్రదించండి.",
      slideLabels: ["పొలం సర్వే", "భూగర్భ జల దృశ్యం", "ఫీల్డ్ పరిశీలన"],
    },
    intro: {
      label: "మా సర్వే సేవలు",
      title: "సరైన బోర్ పాయింట్ కోసం చూస్తున్నారా?",
      subtitle:
        "రైతులు, ఇంటి యజమానులు మరియు వ్యాపార సంస్థలు బోరు డ్రిల్లింగ్ చేయించే ముందు అనుకూలమైన స్థలాన్ని గుర్తించేందుకు మేము భూగర్భ జల సర్వే సేవలు అందిస్తాము.",
      items: [
        {
          title: "వ్యవసాయ భూముల సర్వే",
          desc: "సాగు నీటి కోసం పొలాలు మరియు తోటలలో అనుకూలమైన బోర్ పాయింట్ గుర్తింపు.",
        },
        {
          title: "ఇంటి స్థలాల బోర్ సర్వే",
          desc: "రిగ్ వాహనం ప్రవేశం మరియు ఇంటి దూరాలను బట్టి పాయింట్ తనిఖీ.",
        },
        {
          title: "వాణిజ్య స్థలాల సర్వే",
          desc: "వెంచర్లు, పరిశ్రమలు మరియు వాణిజ్య ప్రాంగణాలకు బోర్ పాయింట్ సర్వే.",
        },
        {
          title: "భూగర్భ జల నిర్ధారణ సూచన",
          desc: "ఊహాజనితంగా కాకుండా పరికరాలతో పరీక్షించి సరైన డ్రిల్లింగ్ సూచనలు.",
        },
      ],
      instrumentsLink: "మా సర్వే పరికరాలు చూడండి",
    },
    howItWorks: {
      label: "4 సులభమైన దశలు",
      title: "సర్వే ప్రక్రియ ఎలా జరుగుతుంది",
      subtitle: "కొత్త బోరు వేయాలని ఆలోచిస్తున్నారా? డ్రిల్లింగ్‌కు ముందే మీ భూమిని సర్వే చేయించుకోండి.",
      cta: "మీ సర్వే బుక్ చేయండి",
      steps: [
        {
          step: "01",
          title: "మమ్మల్ని సంప్రదించండి",
          desc: "వినియోగదారులు మమ్మల్ని సంప్రదించి తమ స్థలం మరియు సర్వే అవసరాలను తెలియజేస్తారు.",
        },
        {
          step: "02",
          title: "స్థల సందర్శన",
          desc: "మా బృందం మీ స్థలానికి వచ్చి భూమి పరిస్థితిని మరియు అవసరాన్ని పరిశీలిస్తుంది.",
        },
        {
          step: "03",
          title: "సర్వే & విశ్లేషణ",
          desc: "అందుబాటులో ఉన్న పరికరాలు మరియు తగిన విధానాలతో భూగర్భ జల సర్వే నిర్వహించబడుతుంది.",
        },
        {
          step: "04",
          title: "సర్వే ఫలితాలు & సూచన",
          desc: "అనుకూలమైన బోర్‌వెల్ పాయింట్ల గురించి కస్టమర్లకు స్పష్టమైన వివరాలు మరియు సూచనలు ఇస్తాము.",
        },
      ],
    },
    whyChooseUs: {
      label: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
      title: "నమ్మకమైన మరియు బాధ్యతాయుతమైన సర్వే విధానం",
      subtitle:
        "తెలంగాణ & ఆంధ్రప్రదేశ్‌లోని రైతులు మరియు ఇంటి యజమానులకు నిజాయితీగల మార్గదర్శకత్వం.",
      items: [
        {
          title: "వృత్తిపరమైన సర్వే విధానం",
          desc: "మీ భూమి సరిహద్దులు మరియు రిగ్ ప్రవేశ మార్గాన్ని పరిశీలిస్తూ క్రమబద్ధమైన సర్వే.",
        },
        {
          title: "తగిన సర్వే పద్ధతులు",
          desc: "స్థల పరిస్థితులకు అనుగుణంగా సరైన పరికరాలు మరియు క్షేత్ర పరిశీలనల వినియోగం.",
        },
        {
          title: "వ్యవసాయ & ఇంటి స్థలాల అనుభవం",
          desc: "పొలాలు, ఇంటి ప్లాట్లు మరియు వెంచర్లలో విస్తృతమైన క్షేత్రస్థాయి అనుభవం.",
        },
        {
          title: "సులభమైన తెలుగు వివరణ",
          desc: "రైతులు మరియు యజమానులు సులభంగా అర్థం చేసుకునేలా తెలుగు & ఇంగ్లీషులో స్పష్టమైన సలహా.",
        },
        {
          title: "తెలంగాణ & ఆంధ్రప్రదేశ్ అంతటా సేవలు",
          desc: "అందుబాటును బట్టి రెండు తెలుగు రాష్ట్రాలలోని జిల్లాలకు క్షేత్ర సందర్శన.",
        },
        {
          title: "సరైన డ్రిల్లింగ్ నిర్ణయానికి సహాయం",
          desc: "ఎలాంటి అతిశయోక్తి హామీలు లేకుండా శాస్త్రీయ పరిశీలనతో సరైన నిర్ణయం తీసుకోవడంలో తోడ్పాటు.",
        },
      ],
    },
    serviceAreas: {
      label: "సేవా ప్రాంతాలు",
      title: "తెలంగాణ & ఆంధ్రప్రదేశ్ అంతటా సేవలు",
      subtitle:
        "అందుబాటును బట్టి తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని జిల్లాలు మరియు గ్రామాలకు సర్వే సేవలు అందిస్తాము. మీ ప్రాంతంలో లభ్యత కోసం మమ్మల్ని సంప్రదించండి.",
      cta: "మీ ప్రాంతంలో సర్వే లభ్యతను తెలుసుకోండి",
    },
    stories: {
      label: "విజయ గాథలు",
      title: "ఫీల్డ్ సర్వే ఫలితాలు & కస్టమర్ అనుభవాలు",
      subtitle: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ నుండి ధృవీకరించబడిన ఫీల్డ్ ఫోటోలు మరియు అనుభవాలు.",
      beforeLabel: "సర్వేకు ముందు",
      markedLabel: "మార్క్ చేసిన పాయింట్",
      outcomeLabel: "ఫీల్డ్ ఫలితం",
      depthLabel: "లోతు వివరాలు",
      yieldLabel: "నీటి ప్రవాహం",
      permissionPrefix: "యజమాని అనుమతితో",
      viewAll: "అన్ని విజయ గాథలు చూడండి",
      contactCta: "సంప్రదించండి",
      emptyTitle: "ధృవీకరించబడిన ఫీల్డ్ సర్వే కథనాలు",
      emptyBody:
        "యజమానుల అనుమతితో ధృవీకరించబడిన అసలైన ఫీల్డ్ ఫోటోలు మరియు కస్టమర్ అనుభవాలను మాత్రమే మేము ఇక్కడ ప్రచురిస్తాము.",
      emptyAction: "సంప్రదించండి",
    },
    about: {
      label: "మా గురించి",
      title: "బాధ్యతాయుతమైన బోర్ పాయింట్ సర్వే సేవలు",
      subtitle:
        "బోరు వేసే ముందు భూగర్భ పరిస్థితులను పరిశీలించి, రైతులు మరియు యజమానులకు సరైన సమాచారం అందించడమే మా లక్ష్యం.",
      qualLabel: "విద్యార్హత",
      prevWorksLabel: "సర్వే అనుభవం",
      researchLabel: "భూగర్భ పరిశీలన",
      knowMore: "మరింత తెలుసుకోండి",
      contactUs: "సంప్రదించండి",
      waText: "వాట్సాప్",
    },
    booking: {
      label: "సర్వే బుకింగ్ ఫారం",
      title: "ఈరోజే బోర్ పాయింట్ సర్వే కోసం కాల్ అభ్యర్థించండి",
      subtitle:
        "కింది ఫారమ్‌లో మీ వివరాలు పంపితే మా టీమ్ మీకు తిరిగి కాల్ చేస్తుంది లేదా నేరుగా ఫోన్ చేయవచ్చు.",
      formTitle: "సర్వే బుకింగ్ వివరాలు",
      nameLabel: "కస్టమర్ పేరు *",
      namePlaceholder: "మీ పూర్తి పేరు రాయండి",
      phoneLabel: "మొబైల్ నంబర్ *",
      phonePlaceholder: "10 అంకెల మొబైల్ నంబర్",
      districtLabel: "జిల్లా *",
      districtPlaceholder: "మీ జిల్లా పేరు",
      villageLabel: "గ్రామం / ప్రాంతం *",
      villagePlaceholder: "ఉదా: గీసుగొండ, వరంగల్",
      landTypeLabel: "సర్వే అవసరం *",
      messageLabel: "అదనపు వివరాలు (ఐచ్ఛికం)",
      messagePlaceholder: "భూమి విస్తీర్ణం లేదా ఇతర వివరాలు (ఐచ్ఛికం)",
      submitBtn: "సర్వే కాల్ కోసం అభ్యర్థించండి",
      submittingBtn: "నమోదు అవుతోంది...",
      sendWhatsappBtn: "వాట్సాప్‌లో పంపండి",
      successTitle: "మీ అభ్యర్థన నమోదు అయింది! మా టీమ్ త్వరలోనే కాల్ చేస్తుంది",
      hoursLabel: "పని వేళలు",
      responseLabel: "స్పందన సమయం",
      areasLabel: "సేవా ప్రాంతం",
    },
    faq: {
      label: "సందేహాలు & సమాధానాలు",
      title: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      subtitle: "బోరు వేసే ముందు రైతులు మరియు యజమానులు అడిగే ముఖ్యమైన ప్రశ్నలకు స్పష్టమైన సమాధానాలు.",
    },
    footer: {
      quickLinks: "త్వరిత లింకులు",
      privacy: "గోప్యతా విధానం (Privacy Policy)",
      terms: "నియమాలు & షరతులు (Terms)",
      contactsTitle: "సంప్రదించాల్సిన నంబర్లు",
      areasTitle: "సేవా ప్రాంతాలు",
      disclaimerHeading: "నిజాయితీగల శాస్త్రీయ గమనిక:",
    },
    testimonials: {
      emptyTitle: "ధృవీకరించబడిన కస్టమర్ అభిప్రాయాలు",
      emptyDesc:
        "రైతులు, ఇంటి యజమానులు మరియు భూయజమానుల నిజమైన అభిప్రాయాలను ధృవీకరించిన తర్వాతే ఇక్కడ ప్రచురిస్తాము.",
      googleBtn: "గూగుల్ రివ్యూలు చూడండి",
    },
    sampleReport: {
      badge: "నమూనా బోర్ పాయింట్ సర్వే రిపోర్ట్",
      pointLabel: "సూచించిన పాయింట్",
      pointValue: "ప్రధాన పాయింట్ P1 (ప్రత్యామ్నాయ P2 తో)",
      depthLabel: "అంచనా లోతు పరిధి",
      depthValue: "భూగర్భ పరిస్థితులను బట్టి అంచనా లోతు",
      yieldLabel: "జల సూచన అంచనా",
      yieldValue: "అనుకూల రాతి పగుళ్ల సూచన (హామీ కాదు)",
      seasonLabel: "కాలానుగుణ పరిశీలన",
      seasonValue: "వర్షాకాలం & వేసవి వాటర్ టేబుల్ మార్పుల పరిశీలన",
      costLabel: "డ్రిల్లింగ్ మార్గదర్శకత్వం",
      costValue: "రిగ్ రాకముందే కేసింగ్ మరియు లోతుపై స్పష్టమైన సూచన",
      sampleWarning:
        "ఇది కేవలం నమూనా రిపోర్ట్ మాత్రమే. అసలు ఫలితాలు భూగర్భ సహజ నిర్మాణంపై ఆధారపడి ఉంటాయి మరియు నీటి లభ్యతకు హామీ ఇవ్వవు.",
    },
  },
};

const LAND_TYPE_LABELS = {
  en: {
    "Agricultural Land": "Agricultural Land",
    Residential: "Residential",
    Commercial: "Commercial",
    Other: "Other",
  },
  te: {
    "Agricultural Land": "వ్యవసాయ భూమి (Agricultural Land)",
    Residential: "ఇంటి స్థలం (Residential)",
    Commercial: "వాణిజ్య స్థలం (Commercial)",
    Other: "ఇతర అవసరం (Other)",
  },
};

const FILTER_LABELS_TE = {
  All: "అన్నీ",
  "Field Survey Activities": "ఫీల్డ్ సర్వే కార్యకలాపాలు",
  "Agricultural Land": "వ్యవసాయ భూములు",
  "Survey Instruments": "సర్వే పరికరాలు",
  "Team / Professionals": "మా టీమ్ / నిపుణులు",
  "Completed Fieldwork": "పూర్తయిన ఫీల్డ్ వర్క్",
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
