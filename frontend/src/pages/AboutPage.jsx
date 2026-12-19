import { ArrowRight, Compass, Cpu, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, formatPhoneDisplay, isConfiguredValue } from "../utils/contact";

export function AboutPage() {
  const { settings } = useSettings();
  const { lang } = useLanguage();

  const primaryPhone = settings.phone || "8125376626";
  const primaryTel = buildTelUrl(primaryPhone);

  const cards =
    lang === "te"
      ? [
          {
            icon: Users,
            title: "మేము అందించే సేవలు",
            body: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లోని వ్యవసాయ పొలాలు, ఇంటి స్థలాలు మరియు వాణిజ్య ప్రాంగణాలకు బోర్ పాయింట్ సర్వే సేవలు అందిస్తాము.",
          },
          {
            icon: Compass,
            title: "మా సర్వే విధానం",
            body: "క్షేత్రస్థాయి భూమి పరిశీలన, రిగ్ ప్రవేశ మార్గం మరియు భౌగోళిక పరిస్థితులను పరిశీలించి పాయింట్ మార్కింగ్ చేస్తాము.",
          },
          {
            icon: Cpu,
            title: "ఉపయోగించే పరికరాలు & పద్ధతులు",
            body: "భూమి పరిస్థితులకు అనుగుణంగా అందుబాటులో ఉన్న జియోఫిజికల్ సర్వే పరికరాలు మరియు శాస్త్రీయ పద్ధతులను ఉపయోగిస్తాము.",
          },
          {
            icon: MapPin,
            title: "మేము సేవలు అందించే ప్రాంతాలు",
            body: "అందుబాటును బట్టి తెలంగాణ మరియు ఆంధ్రప్రదేశ్ అంతటా గ్రామాలు మరియు పట్టణాలలో ఫీల్డ్ సర్వేలు నిర్వహిస్తాము.",
          },
          {
            icon: ShieldCheck,
            title: "బాధ్యతాయుతమైన మార్గదర్శకత్వం",
            body: "నీటి లభ్యత ప్రకృతిపై ఆధారపడి ఉంటుంది కాబట్టి మేము ఎట్టి పరిస్థితుల్లోనూ అబద్ధపు హామీలు ఇవ్వకుండా నిజాయితీగా వివరిస్తాము.",
          },
        ]
      : [
          {
            icon: Users,
            title: "What services we provide",
            body: "Agricultural land bore point surveys, residential plot bore surveys, commercial site evaluations, and pre-drilling underground water detection guidance.",
          },
          {
            icon: Compass,
            title: "Our survey approach",
            body: "We inspect terrain, property boundaries, and drilling rig access on site before conducting structured readings across suitable ground lines.",
          },
          {
            icon: Cpu,
            title: "Instruments & methods used",
            body: "We combine surface geology evaluation with dedicated geophysical surveying instruments selected according to site conditions.",
          },
          {
            icon: MapPin,
            title: "Areas we serve",
            body: "On-site survey visits coordinated across Telangana and Andhra Pradesh, subject to route and schedule availability.",
          },
          {
            icon: ShieldCheck,
            title: "Commitment to responsible guidance",
            body: "Groundwater availability depends on natural subsurface formations. We share factual field observations honestly and never make unrealistic yield guarantees.",
          },
        ];

  return (
    <>
      <SEO
        title={lang === "te" ? "మా గురించి | బోర్ పాయింట్ సర్వే" : "About Us | Bore Point Survey"}
        description={`Learn about ${settings.businessName}, our pre-drilling groundwater surveying approach, instruments, and service across Telangana and Andhra Pradesh.`}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#28B8CC]/15 blur-3xl"
        />
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">
            {lang === "te" ? "మా గురించి" : "About Us"}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            {lang === "te"
              ? "బాధ్యతాయుతమైన భూగర్భ జల సర్వే & బోర్ పాయింట్ మార్గదర్శకత్వం"
              : "Scientific Bore Point Surveys Across Telangana & Andhra Pradesh"}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#CBE0E3] sm:text-lg">
            {lang === "te"
              ? "రైతులు, ఇంటి యజమానులు మరియు భూయజమానులు బోరు వేసే ముందు సరైన నిర్ణయం తీసుకునేలా శాస్త్రీయ సర్వే సేవలు అందిస్తున్నాము."
              : `${settings.businessName} helps farmers, homeowners, and landowners evaluate subsurface conditions before drilling a borewell.`}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="container-shell">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="text-2xl font-semibold text-[#0A2128] sm:text-3xl">
                {lang === "te" ? "మేము ఎవరు" : "Who we are"}
              </h2>
              <p className="text-base leading-relaxed text-[#38535B]">
                {lang === "te"
                  ? "బోరు డ్రిల్లింగ్ చేయడానికి చాలా ఖర్చు అవుతుంది. ఊహాజనితంగా బోర్ వేసి నష్టపోకుండా, క్షేత్రస్థాయి పరిశీలన మరియు సర్వే పరికరాలతో సరైన బోర్ పాయింట్ ఎంపికలో మేము సహాయం చేస్తాము."
                  : "Drilling a borewell is a major investment for any farmer or homeowner. Instead of guessing a spot blindly, our team visits your property to conduct an equipment-based survey and explain suitable candidate drilling points."}
              </p>
              <p className="text-base leading-relaxed text-[#38535B]">
                {lang === "te"
                  ? `${settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"} (${settings.primaryAdvisor?.titleTe || "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ)"}) మార్గదర్శకత్వంలో మరియు ${settings.secondaryContact?.name || "K. Ramesh"} ఫీల్డ్ కోఆర్డినేషన్‌తో సర్వేలు నిర్వహిస్తున్నాము.`
                  : `Field assessments are guided with geological oversight from ${settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"} (${settings.primaryAdvisor?.title || "Assistant Professor (Geology)"}) alongside field coordinator ${settings.secondaryContact?.name || "K. Ramesh"}.`}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/instruments" className="btn-secondary text-xs">
                  {lang === "te" ? "మా సర్వే పరికరాలు" : "Explore Our Instruments"} &rarr;
                </Link>
                <Link to="/gallery" className="btn-secondary text-xs">
                  {lang === "te" ? "ఫీల్డ్ గ్యాలరీ" : "View Field Gallery"}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card overflow-hidden">
                <img
                  src="/images/about-team-fieldwork.jpg"
                  alt="Field survey professionals inspecting farmland boundaries"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="border-t border-[#0A2128]/[0.06] px-4 py-3 text-xs text-[#587179]">
                  {lang === "te"
                    ? "సర్వేకు ముందు భూమి హద్దులు మరియు స్థల పరిస్థితుల పరిశీలన."
                    : "On-site terrain and boundary inspection before conducting subsurface readings."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((item) => (
              <div key={item.title} className="glass-surface p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B6E87]/10 text-[#0B6E87]">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#0A2128]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#38535B]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="glass-dark mt-14 flex flex-col justify-between gap-6 bg-gradient-to-br from-[#06181F] to-[#0B2B36] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold">
                {lang === "te"
                  ? "బోరు వేసే ముందు మమ్మల్ని సంప్రదించండి"
                  : "Before You Drill a Borewell, Contact Us for a Bore Point Survey."}
              </h2>
              <p className="mt-2 text-sm text-[#CBE0E3]">
                {lang === "te"
                  ? "తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లో మీ స్థలం వివరాలతో కాల్ చేయండి లేదా బుక్ చేయండి."
                  : "Share your district, village, and land requirement to schedule an on-site visit."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {primaryTel && isConfiguredValue(primaryPhone) && (
                <a href={primaryTel} className="btn-call text-xs">
                  <Phone className="h-4 w-4" /> {formatPhoneDisplay(primaryPhone)}
                </a>
              )}
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#06181F] transition-colors hover:bg-[#F2F7F6]"
              >
                {lang === "te" ? "సర్వే బుక్ చేయండి" : "Book a Survey"}{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
