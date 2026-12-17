import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Droplets,
  Expand,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { EnquiryForm } from "../components/EnquiryForm";
import { Reveal, ScaleCard } from "../components/MotionPrimitives";
import { SampleReportCard } from "../components/SampleReportCard";
import { SEO } from "../components/SEO";
import { SuccessStoriesGrid } from "../components/SuccessStoriesGrid";
import { Hero3DCharacter } from "../components/Hero3DCharacter";
import { TestimonialSlider } from "../components/TestimonialSlider";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { DISTRICTS } from "../data/districts";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { buildTelUrl, buildWhatsAppUrl, formatPhoneDisplay } from "../utils/contact";

export function HomePage() {
  const { settings } = useSettings();
  const { lang, t, filterLabel } = useLanguage();

  const [heroSlide, setHeroSlide] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(null);
  const [activeCta, setActiveCta] = useState("idle");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setActiveCta("idle");
  };

  const { data: servicesRes } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => apiFetch("/services"),
  });
  const { data: equipmentRes } = useQuery({
    queryKey: ["public-equipment"],
    queryFn: () => apiFetch("/equipment"),
  });
  const { data: projectsRes } = useQuery({
    queryKey: ["public-projects"],
    queryFn: () => apiFetch("/projects"),
  });
  const { data: galleryRes } = useQuery({
    queryKey: ["public-gallery", "home"],
    queryFn: () => apiFetch("/gallery?limit=9"),
  });
  const { data: faqsRes } = useQuery({
    queryKey: ["public-faqs"],
    queryFn: () => apiFetch("/faqs"),
  });
  const { data: storiesRes } = useQuery({
    queryKey: ["public-success-stories"],
    queryFn: () => apiFetch("/success-stories"),
  });
  const { data: testimonialsRes } = useQuery({
    queryKey: ["public-testimonials"],
    queryFn: () => apiFetch("/testimonials"),
  });

  const services = servicesRes?.data || [];
  const equipment = equipmentRes?.data || [];
  const projects = projectsRes?.data || [];
  const gallery = galleryRes?.data || [];
  const faqs = faqsRes?.data || [];
  const stories = storiesRes?.data || [];
  const testimonials = testimonialsRes?.data || [];

  const slides = useMemo(
    () => [
      {
        id: "field",
        type: "image",
        src: resolveMediaUrl(settings.heroMedia?.fieldPhotoUrl || "/images/aquifer-hero-cutaway.jpg"),
        label: t.hero.slideLabels[0],
        alt: "Transparent earth cutaway revealing bright blue underground aquifers beneath Indian farmland",
      },
      {
        id: "flow",
        type: settings.heroMedia?.successVideoUrl ? "video" : "image",
        src: resolveMediaUrl(settings.heroMedia?.successVideoUrl || "/images/aquifer-borewell-tapping.jpg"),
        label: t.hero.slideLabels[1],
        alt: "Precision borewell tapping into glowing blue underground fracture aquifer stream",
      },
      {
        id: "instrument",
        type: "image",
        src: resolveMediaUrl(
          settings.heroMedia?.instrumentPhotoUrl || "/images/aquifer-network-mapping.jpg"
        ),
        label: t.hero.slideLabels[2],
        alt: "Subsurface aquifer network mapped beneath farmland and residential plots",
      },
    ],
    [settings.heroMedia, t.hero.slideLabels]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const filteredGallery =
    galleryFilter === "All"
      ? gallery
      : gallery.filter((g) => g.category === galleryFilter);

  const primaryPhone = settings.phone || "8125376626";
  const primaryTel = buildTelUrl(primaryPhone);
  const primaryWa = buildWhatsAppUrl(
    settings.whatsapp || primaryPhone,
    "Namaste, I need bore point survey in Telangana / Andhra Pradesh. Please share details."
  );

  const secondaryPhone = settings.secondaryContact?.phone || "9949567557";
  const secondaryTel = buildTelUrl(secondaryPhone);
  const secondaryWa = buildWhatsAppUrl(
    settings.secondaryContact?.whatsapp || secondaryPhone,
    "Namaste Ramesh garu, I need bore point survey details."
  );

  const tgDistricts = DISTRICTS.filter((d) => d.state === "Telangana");
  const apDistricts = DISTRICTS.filter((d) => d.state === "Andhra Pradesh");

  const filterKeys = ["All", "Farm", "House", "Real Estate", "Success Water", "Instruments"];

  const activeSlide = slides[heroSlide % slides.length];

  return (
    <>
      <SEO
        title={
          lang === "te"
            ? "బోర్ పాయింట్ సర్వే & భూగర్భ జల నిర్ధారణ - తెలంగాణ & ఏపీ"
            : "Bore Point Survey & Underground Water Detection in Telangana & AP"
        }
        description="Scientific bore point survey and underground water detection across Telangana and Andhra Pradesh. Guidance by Dr. S. Satheesh Kumar, Assistant Professor (Geology). Call 8125376626 / 9949567557."
      />

      {/* 1. HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative overflow-hidden bg-[#111917] text-white"
      >
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.6 }}
              className="h-full w-full"
            >
              {activeSlide.type === "video" ? (
                <video
                  src={activeSlide.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover object-center opacity-50"
                />
              ) : (
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="h-full w-full object-cover object-center opacity-50"
                />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-[#16221F]/75" />
        </div>

        <div className="container-shell relative z-10 py-12 sm:py-16 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Hero Copy & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 lg:col-span-8"
            >
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#86C7B9]">
                <Award className="h-4 w-4 text-[#C88A2E]" />
                <span>{t.hero.badge}</span>
              </p>

              <div className="space-y-2.5">
                <p className="text-2xl font-semibold leading-snug text-[#D4DDD9] sm:text-3xl lg:text-[32px]">
                  {t.hero.teluguHeadline}
                </p>
                <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  {t.hero.headline}
                </h1>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-[#D4DDD9] sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-1">
                {primaryTel && (
                  <a
                    href={primaryTel}
                    onMouseEnter={() => setActiveCta("call")}
                    onMouseLeave={() => setActiveCta("idle")}
                    onFocus={() => setActiveCta("call")}
                    onBlur={() => setActiveCta("idle")}
                    className="btn-call px-5 text-sm sm:text-base"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t.hero.callNow}</span>
                    <span className="font-mono text-sm opacity-95">
                      {formatPhoneDisplay(primaryPhone)}
                    </span>
                  </a>
                )}

                {primaryWa && (
                  <a
                    href={primaryWa}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => setActiveCta("whatsapp")}
                    onMouseLeave={() => setActiveCta("idle")}
                    onFocus={() => setActiveCta("whatsapp")}
                    onBlur={() => setActiveCta("idle")}
                    className="btn-whatsapp px-5 text-sm sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.hero.whatsappNow}</span>
                  </a>
                )}

                <a
                  href="#book-survey"
                  onMouseEnter={() => setActiveCta("book")}
                  onMouseLeave={() => setActiveCta("idle")}
                  onFocus={() => setActiveCta("book")}
                  onBlur={() => setActiveCta("idle")}
                  className="btn-blue px-5 text-sm sm:text-base"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  <span>{t.hero.bookSurvey}</span>
                </a>
              </div>

              {/* Service Areas & Slide Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs text-[#D4DDD9]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#86C7B9]" />
                  <span>{t.hero.servingLabel}</span>
                </div>

                <div className="flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setHeroSlide(idx)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        idx === heroSlide % slides.length
                          ? "bg-[#0F5C4D] text-white"
                          : "bg-white/10 text-white/80 hover:bg-white/20"
                      }`}
                    >
                      {idx + 1}. {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Hero Right Visual: Interactive 3D Character + Compact Contacts */}
            <div className="space-y-3 lg:col-span-4">
              <Hero3DCharacter
                activeCta={activeCta}
                pointerX={pointerX}
                pointerY={pointerY}
              />

              <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-white/10 bg-[#16221F]/60 p-3 backdrop-blur-md">
                <div>
                  <p className="truncate text-xs font-semibold text-white">
                    {settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                  </p>
                  <a
                    href={primaryTel || "tel:8125376626"}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#86C7B9] hover:text-white"
                  >
                    <Phone className="h-3 w-3" /> {formatPhoneDisplay(primaryPhone)}
                  </a>
                </div>
                <div className="border-l border-white/10 pl-2.5">
                  <p className="truncate text-xs font-semibold text-white">
                    {settings.secondaryContact?.name || "K. Ramesh"}
                  </p>
                  <a
                    href={secondaryTel || "tel:9949567557"}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#86C7B9] hover:text-white"
                  >
                    <Phone className="h-3 w-3" /> {formatPhoneDisplay(secondaryPhone)}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="border-b border-[#1A2421]/[0.08] bg-white py-5">
        <div className="container-shell">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: t.trust.surveysCompleted,
                value: settings.trustMetrics?.surveysCompleted,
                fallback: lang === "te" ? "ఫీల్డ్ సర్వే రికార్డులు" : "Verified Field Records",
              },
              {
                label: t.trust.successRate,
                value: settings.trustMetrics?.successRate,
                fallback: lang === "te" ? "శాస్త్రీయ అంచనా" : "Scientific Assessment",
              },
              {
                label: t.trust.districtsCovered,
                value: settings.trustMetrics?.districtsCovered,
                fallback: t.trust.tgApScope,
              },
              {
                label: t.trust.yearsExperience,
                value: settings.trustMetrics?.yearsExperience,
                fallback: t.trust.fieldDriven,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center rounded-xl border border-[#1A2421]/[0.08] bg-[#F7F6F2] px-4 py-3"
              >
                <p className="text-xs font-medium text-[#4F5B56]">{stat.label}</p>
                <p className="mt-0.5 text-base font-semibold text-[#1A2421]">
                  {stat.value ? <AnimatedCounter value={stat.value} /> : stat.fallback}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-14 sm:py-16">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-2xl">
              <span className="meta-label">
                <Compass className="h-4 w-4 text-[#0F5C4D]" /> {t.services.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                {t.services.title}
              </h2>
              <p className="mt-2 text-base text-[#4F5B56]">{t.services.subtitle}</p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const title = lang === "te" && service.titleTe ? service.titleTe : service.title;
              const desc =
                lang === "te" && service.shortDescriptionTe
                  ? service.shortDescriptionTe
                  : service.shortDescription;
              const price =
                lang === "te" && service.startingPriceTe
                  ? service.startingPriceTe
                  : service.startingPrice;

              return (
                <ScaleCard key={service._id} delay={idx * 0.04} className="surface-card flex flex-col overflow-hidden">
                  <div className="relative h-44 overflow-hidden bg-[#111917]">
                    <img
                      src={resolveMediaUrl(service.image || "/images/hero-field-survey.jpg")}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {price && (
                      <span className="absolute bottom-3 left-3 rounded-md bg-[#111917]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        {price}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold text-[#1A2421]">{title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#4F5B56]">{desc}</p>

                    <div className="mt-4 flex items-center gap-2 border-t border-[#1A2421]/[0.08] pt-4">
                      <a href="#book-survey" className="btn-primary flex-1 py-2 text-xs">
                        {t.services.bookAction}
                      </a>
                      <Link
                        to={`/services/${service.slug}`}
                        className="btn-secondary py-2 text-xs"
                      >
                        {t.services.detailsAction}
                      </Link>
                    </div>
                  </div>
                </ScaleCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SUCCESS STORIES SECTION (shown only when published stories exist) */}
      {stories.length > 0 && (
        <section className="border-y border-[#1A2421]/[0.08] bg-[#F0EEE8] py-14 sm:py-16">
          <div className="container-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="meta-label">
                  <Droplets className="h-4 w-4 text-[#1B6CA8]" /> {t.stories.label}
                </span>
                <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                  {t.stories.title}
                </h2>
              </div>
              <Link to="/success-stories" className="btn-secondary text-xs">
                {t.nav.successStories} &rarr;
              </Link>
            </div>

            <div className="mt-8">
              <SuccessStoriesGrid limit={3} />
            </div>
          </div>
        </section>
      )}

      {/* 5. ABOUT DR. S. SATHEESH KUMAR & K. RAMESH */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-3xl">
              <span className="meta-label">
                <Award className="h-4 w-4 text-[#0F5C4D]" /> {t.about.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                {t.about.title}
              </h2>
              <p className="mt-3 text-base text-[#4F5B56]">{t.about.subtitle}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Primary Advisor Card */}
            <div className="surface-card grid gap-6 bg-[#F7F6F2] p-6 sm:grid-cols-12 sm:p-8 lg:col-span-8">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-xl border border-[#1A2421]/[0.08] bg-white">
                  <img
                    src={resolveMediaUrl(
                      settings.primaryAdvisor?.photo || "/images/about-team-fieldwork.jpg"
                    )}
                    alt={settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                    loading="lazy"
                    className="h-64 w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5C4D] px-2.5 py-1 text-xs font-medium text-white">
                    {lang === "te"
                      ? settings.primaryAdvisor?.titleTe || "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ)"
                      : settings.primaryAdvisor?.title || "Assistant Professor (Geology)"}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-[#1A2421]">
                    {settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                  </h3>

                  <div className="mt-4 space-y-2.5 text-sm text-[#4F5B56]">
                    <p>
                      <strong className="font-semibold text-[#1A2421]">{t.about.qualLabel}: </strong>
                      {settings.primaryAdvisor?.qualifications}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#1A2421]">{t.about.prevWorksLabel}: </strong>
                      {settings.primaryAdvisor?.previousWorksSummary}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#1A2421]">{t.about.researchLabel}: </strong>
                      {settings.primaryAdvisor?.researchSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a href={primaryTel || "tel:8125376626"} className="btn-call text-xs">
                    <Phone className="h-4 w-4" />
                    {formatPhoneDisplay(primaryPhone)}
                  </a>
                  <a
                    href={primaryWa || "https://wa.me/918125376626"}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp text-xs"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.about.waText}
                  </a>
                </div>
              </div>
            </div>

            {/* Field Coordinator Card (K. Ramesh) */}
            <div className="surface-card flex flex-col justify-between border-[#0F5C4D] bg-[#0F5C4D] p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <span className="inline-flex rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white">
                  {lang === "te"
                    ? settings.secondaryContact?.roleTe || "ఫీల్డ్ సర్వే కోఆర్డినేటర్"
                    : settings.secondaryContact?.role || "Field Survey Coordinator"}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {settings.secondaryContact?.name || "K. Ramesh"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D4DDD9]">
                  {lang === "te"
                    ? "గ్రామాలు, మండలాలకు ఫీల్డ్ సర్వే విజిట్లు షెడ్యూల్ చేయడం, లోకేషన్ కోఆర్డినేషన్ మరియు రైతులకు సహాయం చేయడం."
                    : "Coordinates field survey scheduling across Telangana & Andhra Pradesh villages, farm site logistics, and direct WhatsApp location support."}
                </p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                <a
                  href={secondaryTel || "tel:9949567557"}
                  className="btn-call w-full justify-center text-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>{formatPhoneDisplay(secondaryPhone)}</span>
                </a>
                <a
                  href={secondaryWa || "https://wa.me/919949567557"}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp w-full justify-center text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp K. Ramesh</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROJECTS & TELANGANA / ANDHRA PRADESH DISTRICTS COVERED */}
      <section className="border-y border-[#1A2421]/[0.08] bg-[#F7F6F2] py-16 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="meta-label">
              <MapPin className="h-4 w-4 text-[#1B6CA8]" /> {t.projects.label}
            </span>
            <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
              {t.projects.title}
            </h2>
            <p className="mt-2 text-base text-[#4F5B56]">{t.projects.subtitle}</p>
          </div>

          {projects.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {projects.slice(0, 3).map((proj) => (
                <div key={proj._id} className="surface-card p-5">
                  <div className="flex items-center justify-between text-xs font-medium text-[#1B6CA8]">
                    <span>{proj.projectType || proj.category}</span>
                    <span>{proj.year || ""}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[#1A2421]">
                    {lang === "te" && proj.titleTe ? proj.titleTe : proj.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6F7B76]">
                    {[proj.mandal, proj.district || proj.location].filter(Boolean).join(", ")}
                  </p>
                  {proj.result && (
                    <p className="mt-3 rounded-lg bg-[#F0EEE8] px-3 py-1.5 text-xs font-medium text-[#0F5C4D]">
                      {proj.result}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Telangana & AP Districts Coverage (Compact) */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="surface-card p-5">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#1A2421]">
                <MapPin className="h-4 w-4 text-[#0F5C4D]" /> {t.projects.tgTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tgDistricts.slice(0, 10).map((dist) => (
                  <Link
                    key={dist.slug}
                    to={`/locations/${dist.slug}`}
                    className="rounded-md border border-[#1A2421]/10 bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-[#1A2421] transition-colors hover:border-[#0F5C4D] hover:bg-[#0F5C4D] hover:text-white"
                  >
                    {lang === "te" ? dist.nameTe : dist.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#1A2421]">
                <MapPin className="h-4 w-4 text-[#1B6CA8]" /> {t.projects.apTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {apDistricts.slice(0, 10).map((dist) => (
                  <Link
                    key={dist.slug}
                    to={`/locations/${dist.slug}`}
                    className="rounded-md border border-[#1A2421]/10 bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-[#1A2421] transition-colors hover:border-[#1B6CA8] hover:bg-[#1B6CA8] hover:text-white"
                  >
                    {lang === "te" ? dist.nameTe : dist.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INSTRUMENTS SECTION (REAL PHOTOS, SIMPLE TELUGU/ENGLISH, NO GRAPHS) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-3xl">
              <span className="meta-label">
                <Wrench className="h-4 w-4 text-[#0F5C4D]" /> {t.instruments.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                {t.instruments.title}
              </h2>
              <p className="mt-2 text-base text-[#4F5B56]">{t.instruments.subtitle}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {equipment.map((item, idx) => {
              const name = lang === "te" && item.nameTe ? item.nameTe : item.name;
              const simpleRole =
                lang === "te"
                  ? item.simpleRoleTe || item.description
                  : item.simpleRoleEn || item.description;
              const limits =
                lang === "te" ? item.honestLimitsTe || item.honestLimits : item.honestLimits;

              return (
                <ScaleCard key={item._id} delay={idx * 0.05} className="surface-card flex flex-col overflow-hidden">
                  <div className="h-44 overflow-hidden bg-[#111917]">
                    <img
                      src={resolveMediaUrl(item.image || "/images/equipment-field-kit.jpg")}
                      alt={name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-[#1A2421]">{name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4F5B56]">
                      <strong className="font-semibold text-[#1B6CA8]">{t.instruments.whatItDoes}: </strong>
                      {simpleRole}
                    </p>
                    {item.depthRange && (
                      <p className="mt-2.5 rounded-lg bg-[#F0EEE8] px-2.5 py-1.5 text-xs font-medium text-[#0F5C4D]">
                        {t.instruments.depthRangeLabel}: {item.depthRange}
                      </p>
                    )}
                    {limits && (
                      <p className="mt-2.5 rounded-lg bg-[#F7F6F2] px-2.5 py-2 text-[11px] leading-relaxed text-[#4F5B56]">
                        <strong className="font-semibold text-[#1A2421]">{t.instruments.limitsLabel}: </strong>
                        {limits}
                      </p>
                    )}
                  </div>
                </ScaleCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS (5 CLEAR STEPS) */}
      <section className="bg-[#0F5C4D] py-16 text-white sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86C7B9]">
                <Sparkles className="h-4 w-4" /> {t.howItWorks.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                {t.howItWorks.title}
              </h2>
              <p className="mt-2 text-base text-[#D4DDD9]">{t.howItWorks.subtitle}</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.howItWorks.steps.map((st, idx) => (
              <ScaleCard
                key={st.step}
                delay={idx * 0.05}
                className="flex flex-col rounded-xl border border-white/15 bg-white/10 p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C85A17] font-mono text-sm font-semibold text-white">
                  {st.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D4DDD9]">{st.desc}</p>
              </ScaleCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SAMPLE REPORT SECTION */}
      <section className="bg-[#F7F6F2] py-16 sm:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                {t.sampleReport.title}
              </h2>
              <p className="mt-2 text-base text-[#4F5B56]">{t.sampleReport.subtitle}</p>
            </div>
            <div className="mt-8">
              <SampleReportCard />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. PRICING & POLICIES SECTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="meta-label">
              <IndianRupee className="h-4 w-4 text-[#0F5C4D]" /> {t.pricing.label}
            </span>
            <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
              {t.pricing.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="surface-card flex flex-col justify-between border-[#0F5C4D] bg-[#0F5C4D] p-7 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#86C7B9]">
                  {t.pricing.startingLabel}
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {settings.pricing?.startingPrice}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#D4DDD9]">
                  <strong className="font-semibold text-white">{t.pricing.travelLabel}: </strong>
                  {settings.pricing?.travelFeeNote}
                </p>
              </div>

              <div className="mt-6">
                <a href="#book-survey" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#86C7B9] hover:text-white">
                  {t.nav.bookSurvey} &rarr;
                </a>
              </div>
            </div>

            <div className="surface-card grid gap-6 p-7 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="text-sm font-semibold text-[#1A2421]">
                  {t.pricing.includedLabel}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {(settings.pricing?.includedItems || []).map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-[#4F5B56]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A7F4B]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-[#F7F6F2] p-4">
                  <p className="text-xs font-semibold text-[#1A2421]">{t.pricing.paymentLabel}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5B56]">
                    {settings.pricing?.paymentTerms}
                  </p>
                </div>
                <div className="rounded-lg bg-[#F0EEE8] p-4">
                  <p className="text-xs font-semibold text-[#1B6CA8]">{t.pricing.rescheduleLabel}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5B56]">
                    {settings.pricing?.reschedulingPolicy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS SECTION (shown only when published reviews exist) */}
      {testimonials.length > 0 && (
        <section className="border-y border-[#1A2421]/[0.08] bg-[#F0EEE8] py-14 sm:py-16">
          <div className="container-shell">
            <div className="max-w-2xl">
              <span className="meta-label">
                <ShieldCheck className="h-4 w-4 text-[#1A7F4B]" /> {t.testimonials.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                {t.testimonials.title}
              </h2>
            </div>
            <div className="mt-8">
              <TestimonialSlider />
            </div>
          </div>
        </section>
      )}

      {/* 12. FILTERABLE GALLERY (shown only when published items exist) */}
      {gallery.length > 0 && (
        <section className="bg-white py-14 sm:py-16">
          <div className="container-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="meta-label">{t.gallery.label}</span>
                <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                  {t.gallery.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {filterKeys.map((fk) => (
                  <button
                    key={fk}
                    type="button"
                    onClick={() => setGalleryFilter(fk)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                      galleryFilter === fk
                        ? "bg-[#0F5C4D] text-white"
                        : "border border-[#1A2421]/10 bg-[#F7F6F2] text-[#1A2421] hover:bg-[#F0EEE8]"
                    }`}
                  >
                    {filterLabel(fk)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((item) => {
                const title = lang === "te" && item.titleTe ? item.titleTe : item.title;
                const caption = lang === "te" && item.captionTe ? item.captionTe : item.caption;
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="surface-card group relative overflow-hidden text-left"
                  >
                    <div className="relative h-56 overflow-hidden bg-[#111917]">
                      {item.mediaType === "video" && item.videoUrl ? (
                        <video
                          src={resolveMediaUrl(item.videoUrl)}
                          poster={resolveMediaUrl(item.imageUrl)}
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={resolveMediaUrl(item.imageUrl)}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                      <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1A2421]">
                        {filterLabel(item.category)}
                      </span>
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white">
                        {item.mediaType === "video" ? (
                          <PlayCircle className="h-4 w-4" />
                        ) : (
                          <Expand className="h-4 w-4" />
                        )}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-[#1A2421]">{title}</h3>
                      {caption && <p className="mt-1 text-xs text-[#4F5B56]">{caption}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 13. FAQ SECTION (TOP 5 ON HOMEPAGE) */}
      <section className="border-y border-[#1A2421]/[0.08] bg-[#F7F6F2] py-14 sm:py-16">
        <div className="container-shell max-w-4xl">
          <div className="text-center">
            <span className="meta-label justify-center">{t.faq.label}</span>
            <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
              {t.faq.title}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq._id;
              const q = lang === "te" && faq.questionTe ? faq.questionTe : faq.question;
              const a = lang === "te" && faq.answerTe ? faq.answerTe : faq.answer;

              return (
                <div key={faq._id} className="surface-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq._id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#1A2421] hover:bg-[#F7F6F2]"
                  >
                    <span className="text-sm sm:text-base">{q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1B6CA8] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-[#1A2421]/[0.08] px-5 py-4 text-sm leading-relaxed text-[#4F5B56]"
                      >
                        {a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. BOOKING & CONTACT SECTION */}
      <section id="book-survey" className="bg-[#F0EEE8] py-16 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl">
            <span className="meta-label">
              <CalendarCheck2 className="h-4 w-4 text-[#C85A17]" /> {t.booking.label}
            </span>
            <h2 className="mt-2 text-2xl font-semibold text-[#1A2421] sm:text-3xl">
              {t.booking.title}
            </h2>
            <p className="mt-2 text-base text-[#4F5B56]">{t.booking.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* Contact Cards */}
              <div className="surface-card space-y-4 p-6">
                <div className="rounded-xl border border-[#1A2421]/[0.08] bg-[#F7F6F2] p-4">
                  <p className="text-xs font-medium text-[#1B6CA8]">
                    {settings.primaryAdvisor?.title || "Assistant Professor (Geology)"}
                  </p>
                  <p className="text-lg font-semibold text-[#1A2421]">
                    {settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={primaryTel || "tel:8125376626"} className="btn-call text-xs">
                      <Phone className="h-4 w-4" /> {formatPhoneDisplay(primaryPhone)}
                    </a>
                    <a
                      href={primaryWa || "https://wa.me/918125376626"}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-whatsapp text-xs"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-[#1A2421]/[0.08] bg-[#F7F6F2] p-4">
                  <p className="text-xs font-medium text-[#1B6CA8]">
                    {lang === "te"
                      ? settings.secondaryContact?.roleTe || "ఫీల్డ్ సర్వే కోఆర్డినేటర్"
                      : settings.secondaryContact?.role || "Field Survey Coordinator"}
                  </p>
                  <p className="text-lg font-semibold text-[#1A2421]">
                    {settings.secondaryContact?.name || "K. Ramesh"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={secondaryTel || "tel:9949567557"} className="btn-call text-xs">
                      <Phone className="h-4 w-4" /> {formatPhoneDisplay(secondaryPhone)}
                    </a>
                    <a
                      href={secondaryWa || "https://wa.me/919949567557"}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-whatsapp text-xs"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#1A2421]/[0.08] pt-4 text-xs text-[#4F5B56]">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#0F5C4D]" />
                    <span>
                      <strong className="font-semibold text-[#1A2421]">{t.booking.hoursLabel}: </strong>
                      {settings.businessHours}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-[#1B6CA8]" />
                    <span>
                      <strong className="font-semibold text-[#1A2421]">{t.booking.responseLabel}: </strong>
                      {settings.expectedResponseTime}
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A17]" />
                    <span>
                      <strong className="font-semibold text-[#1A2421]">{t.booking.areasLabel}: </strong>
                      Telangana &amp; Andhra Pradesh ({DISTRICTS.slice(0, 6).map((d) => d.name).join(", ")}, &amp; more)
                    </span>
                  </p>
                </div>
              </div>

              {/* Map Embed (only when configured) */}
              {settings.mapUrl && settings.mapUrl.startsWith("https://www.google.com/maps/embed") && (
                <div className="surface-card overflow-hidden p-5">
                  <p className="text-xs font-medium text-[#0F5C4D]">
                    {t.booking.mapTitle}
                  </p>
                  <iframe
                    title="Survey Coverage Map"
                    src={settings.mapUrl}
                    className="mt-3 h-48 w-full rounded-lg border-0"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            {lightboxItem.mediaType === "video" && lightboxItem.videoUrl ? (
              <video
                src={resolveMediaUrl(lightboxItem.videoUrl)}
                controls
                autoPlay
                className="max-h-[75vh] w-full bg-black"
              />
            ) : (
              <img
                src={resolveMediaUrl(lightboxItem.imageUrl)}
                alt={lightboxItem.title}
                className="max-h-[75vh] w-full bg-[#111917] object-contain"
              />
            )}
            <div className="p-4">
              <p className="font-semibold text-[#1A2421]">
                {lang === "te" && lightboxItem.titleTe ? lightboxItem.titleTe : lightboxItem.title}
              </p>
              <p className="mt-1 text-xs text-[#4F5B56]">
                {lang === "te" && lightboxItem.captionTe
                  ? lightboxItem.captionTe
                  : lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
