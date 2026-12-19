import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Droplets,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AquiferExplorer from "../components/AquiferExplorer";
import { EnquiryForm } from "../components/EnquiryForm";
import { HeroSlideshow } from "../components/HeroSlideshow";
import { APPLE_EASE, Reveal, ScaleCard } from "../components/MotionPrimitives";
import { SEO } from "../components/SEO";
import { SuccessStoriesGrid } from "../components/SuccessStoriesGrid";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { buildTelUrl, buildWhatsAppUrl, formatPhoneDisplay, isConfiguredValue } from "../utils/contact";
import { DEFAULT_HERO_SLIDES, inferMediaType, isVideoUrl } from "../utils/media";

const STEP_ICONS = [PhoneCall, MapPin, Search, FileCheck2];
const WHY_ICONS = [Compass, CheckCircle2, Droplets, Users, MapPin, ShieldCheck];
const INTRO_ICONS = [Droplets, Compass, MapPin, ShieldCheck];

export function HomePage() {
  const { settings } = useSettings();
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  const [openFaqId, setOpenFaqId] = useState(null);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    return () => clearTimeout(timer);
  }, [location.hash]);

  const { data: faqsRes } = useQuery({
    queryKey: ["public-faqs"],
    queryFn: () => apiFetch("/faqs"),
  });

  const faqs = faqsRes?.data || [];

  // Build slides from Admin-configured heroSlides (photos & videos),
  // falling back to curated Telangana & AP bore-point survey photography.
  const slides = useMemo(() => {
    const configured = Array.isArray(settings.heroSlides)
      ? settings.heroSlides
          .filter((slide) => slide && slide.isActive !== false && slide.url)
          .slice()
          .sort((a, b) => Number(a.displayOrder || 0) - Number(b.displayOrder || 0))
          .map((slide, idx) => ({
            ...slide,
            id: slide.id || `custom-slide-${idx}`,
            mediaType: inferMediaType(slide.url, slide.mediaType),
          }))
      : [];

    if (configured.length > 0) {
      return configured;
    }

    const baseSlides = DEFAULT_HERO_SLIDES.slice();
    const legacyVideo = settings.heroMedia?.successVideoUrl;
    if (legacyVideo && isVideoUrl(legacyVideo)) {
      baseSlides.splice(1, 0, {
        id: "hero-field-video",
        mediaType: "video",
        url: legacyVideo,
        posterUrl: "/images/hero-borewell-strike.jpg",
        label: "Field Survey & Borewell Video",
        labelTe: "ఫీల్డ్ సర్వే & బోర్ వీడియో",
        alt: "Bore point survey fieldwork and groundwater flow video",
        durationSeconds: 12,
        displayOrder: 2,
        isActive: true,
      });
    }

    return baseSlides;
  }, [settings.heroSlides, settings.heroMedia]);

  const primaryPhone = settings.phone || "8125376626";
  const primaryTel = buildTelUrl(primaryPhone);
  const primaryWa = buildWhatsAppUrl(
    settings.whatsapp || primaryPhone,
    "Namaste, I need a bore point survey in Telangana / Andhra Pradesh. Please share details."
  );

  const secondaryPhone = settings.secondaryContact?.phone || "9949567557";
  const secondaryTel = buildTelUrl(secondaryPhone);
  const secondaryWa = buildWhatsAppUrl(
    settings.secondaryContact?.whatsapp || secondaryPhone,
    "Namaste Ramesh garu, I need bore point survey details."
  );

  return (
    <>
      <SEO
        title={
          lang === "te"
            ? "బోర్ పాయింట్ సర్వే & భూగర్భ జల నిర్ధారణ - తెలంగాణ & ఆంధ్రప్రదేశ్"
            : "Bore Point Survey & Underground Water Detection | Telangana & AP"
        }
        description="Professional underground water detection and bore point survey services across Telangana and Andhra Pradesh. Get your land surveyed before drilling."
      />

      {/* 2. FULL-BLEED TRANSPARENT AQUIFER SLIDESHOW (PHOTOS & VIDEOS, NO SIDE BOX) */}
      <HeroSlideshow slides={slides} lang={lang}>
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: APPLE_EASE }}
          className="space-y-6"
        >
          <div className="glass-pill border-[#6FE0EC]/40 bg-[#06181F]/35 text-[#D2F6F9]">
            <MapPin className="h-3.5 w-3.5 text-[#28B8CC]" />
            <span>{t.hero.badge}</span>
          </div>

          <div className="space-y-2.5">
            {lang === "en" && (
              <p className="hero-sub-shadow text-lg font-medium tracking-tight text-[#8AE6EE] sm:text-xl">
                {t.hero.teluguHeadline}
              </p>
            )}
            <h1 className="hero-text-shadow text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.55rem]">
              {t.hero.headline}
            </h1>
          </div>

          <p className="hero-sub-shadow max-w-xl text-base leading-relaxed text-[#E7F4F6] sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {primaryTel && isConfiguredValue(primaryPhone) && (
              <a href={primaryTel} className="btn-call text-sm sm:text-base">
                <Phone className="h-4 w-4" />
                <span>{t.hero.callNow}</span>
                <span className="font-mono text-xs opacity-95 sm:text-sm">
                  ({formatPhoneDisplay(primaryPhone)})
                </span>
              </a>
            )}

            <a
              href="#book-survey"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/40 bg-white/90 px-6 py-2.5 text-sm font-semibold text-[#06181F] shadow-lg backdrop-blur-md transition-[background-color,transform] duration-200 ease-apple hover:bg-white active:scale-[0.98] sm:text-base"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#0B6E87]" />
              <span>{t.hero.bookSurvey}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <span className="hero-sub-shadow inline-flex items-center gap-2 font-medium text-[#E7F4F6]">
              <span className="h-2 w-2 rounded-full bg-[#28B8CC] shadow-[0_0_8px_rgba(40,184,204,0.85)]" />
              {t.hero.servingLabel}
            </span>
          </div>
        </motion.div>
      </HeroSlideshow>

      {/* 3. SHORT SERVICE INTRODUCTION (MINERAL MIST & GLASS BENTO) */}
      <section className="relative overflow-hidden border-b border-[#0A2128]/[0.07] bg-[#F2F7F6] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-[#28B8CC]/10 blur-3xl"
        />

        <div className="container-shell relative z-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="meta-label inline-flex items-center gap-1.5">
                  <Droplets className="h-4 w-4 text-[#0B6E87]" /> {t.intro.label}
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
                  {t.intro.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#38535B]">
                  {t.intro.subtitle}
                </p>
              </div>

              <Link to="/instruments" className="btn-secondary text-xs">
                {t.intro.instrumentsLink} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.intro.items.map((item, idx) => {
              const Icon = INTRO_ICONS[idx % INTRO_ICONS.length];
              return (
                <ScaleCard
                  key={item.title}
                  delay={idx * 0.05}
                  className="surface-card group flex flex-col justify-between p-6 hover:border-[#0B6E87]/30 hover:shadow-elevated"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B6E87]/10 text-[#0B6E87] transition-colors duration-200 group-hover:bg-[#0B6E87] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#0A2128]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#38535B]">{item.desc}</p>
                  </div>
                </ScaleCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS – PREVIEW (4 SIMPLE STEPS) */}
      <section id="how-it-works" className="bg-[#E4EEEE] py-16 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="meta-label inline-flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-[#0B6E87]" /> {t.howItWorks.label}
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
                  {t.howItWorks.title}
                </h2>
                <p className="mt-2.5 text-base text-[#38535B]">{t.howItWorks.subtitle}</p>
              </div>

              <a href="#book-survey" className="btn-primary text-xs sm:text-sm">
                {t.howItWorks.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.howItWorks.steps.map((st, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <ScaleCard
                  key={st.step}
                  delay={idx * 0.06}
                  className="glass-surface flex flex-col justify-between p-6 hover:border-[#0B6E87]/35 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#06181F] text-[#28B8CC] shadow-sm">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="rounded-full border border-[#0B6E87]/20 bg-[#0B6E87]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#095569]">
                        {st.step}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-[#0A2128]">{st.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#38535B]">{st.desc}</p>
                  </div>
                </ScaleCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + INTERACTIVE SUBSURFACE EXPLORER + SERVICE AREAS */}
      <section className="relative bg-white py-16 sm:py-24">
        <div className="container-shell space-y-16">
          {/* Interactive Hydrogeological Layer Story */}
          <Reveal>
            <AquiferExplorer lang={lang} />
          </Reveal>

          {/* Concise Benefits Grid */}
          <div>
            <Reveal>
              <div className="max-w-2xl">
                <span className="meta-label inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0F766E]" /> {t.whyChooseUs.label}
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
                  {t.whyChooseUs.title}
                </h2>
                <p className="mt-2.5 text-base text-[#38535B]">{t.whyChooseUs.subtitle}</p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.whyChooseUs.items.map((item, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <ScaleCard
                    key={item.title}
                    delay={idx * 0.04}
                    className="surface-card flex items-start gap-4 bg-[#F2F7F6]/85 p-6 hover:border-[#0B6E87]/30 hover:bg-white"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B6E87]/10 text-[#0B6E87]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#0A2128]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#38535B]">{item.desc}</p>
                    </div>
                  </ScaleCard>
                );
              })}
            </div>
          </div>

          {/* Telangana & Andhra Pradesh Coverage Glass Banner */}
          <Reveal>
            <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] p-7 text-white shadow-elevated sm:p-10 lg:flex-row lg:items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#28B8CC]/15 blur-3xl"
              />
              <div className="relative z-10 max-w-2xl">
                <span className="glass-pill border-[#28B8CC]/35 bg-[#28B8CC]/15 text-[#BAEBF0]">
                  <MapPin className="h-3.5 w-3.5 text-[#28B8CC]" /> {t.serviceAreas.label}
                </span>
                <h3 className="mt-3 text-xl font-semibold sm:text-3xl">
                  {t.serviceAreas.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBE0E3] sm:text-base">
                  {t.serviceAreas.subtitle}
                </p>
              </div>
              <a
                href="#book-survey"
                className="relative z-10 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#06181F] shadow-lg transition-[transform,background-color] duration-200 hover:bg-[#F2F7F6] active:scale-[0.98] sm:text-sm"
              >
                {t.serviceAreas.cta} <ArrowRight className="h-4 w-4 text-[#0B6E87]" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SUCCESS STORIES – PREVIEW */}
      <section className="border-y border-[#0A2128]/[0.07] bg-[#F2F7F6] py-16 sm:py-24">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="meta-label inline-flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-[#0F766E]" /> {t.stories.label}
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
                {t.stories.title}
              </h2>
              <p className="mt-2 text-base text-[#38535B]">{t.stories.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link to="/success-stories" className="btn-secondary text-xs">
                {t.stories.viewAll} &rarr;
              </Link>
              <Link to="/contact" className="btn-primary text-xs">
                {t.stories.contactCta}
              </Link>
            </div>
          </div>

          <div className="mt-9">
            <SuccessStoriesGrid limit={3} />
          </div>
        </div>
      </section>

      {/* 7. ABOUT US – PREVIEW */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="meta-label inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#0B6E87]" /> {t.about.label}
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
                  {t.about.title}
                </h2>
                <p className="mt-2 text-base text-[#38535B]">{t.about.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link to="/about" className="btn-secondary text-xs">
                  {t.about.knowMore} &rarr;
                </Link>
                <Link to="/contact" className="btn-primary text-xs">
                  {t.about.contactUs}
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="surface-card grid gap-6 bg-[#F2F7F6]/85 p-6 sm:grid-cols-12 sm:p-8 lg:col-span-8">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#0A2128]/[0.08] bg-white shadow-sm">
                  <img
                    src={resolveMediaUrl(
                      settings.primaryAdvisor?.photo || "/images/about-team-fieldwork.jpg"
                    )}
                    alt={settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                    loading="lazy"
                    className="h-64 w-full object-cover transition-transform duration-500 ease-apple hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06181F] px-3 py-1 text-xs font-medium text-[#8AE6EE]">
                    {lang === "te"
                      ? settings.primaryAdvisor?.titleTe || "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ)"
                      : settings.primaryAdvisor?.title || "Assistant Professor (Geology)"}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-[#0A2128]">
                    {settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm text-[#38535B]">
                    <p>
                      <strong className="font-semibold text-[#0A2128]">{t.about.qualLabel}: </strong>
                      {settings.primaryAdvisor?.qualifications}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#0A2128]">
                        {t.about.prevWorksLabel}:{" "}
                      </strong>
                      {settings.primaryAdvisor?.previousWorksSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {primaryTel && isConfiguredValue(primaryPhone) && (
                    <a href={primaryTel} className="btn-call text-xs">
                      <Phone className="h-4 w-4" />
                      {formatPhoneDisplay(primaryPhone)}
                    </a>
                  )}
                  {primaryWa && isConfiguredValue(settings.whatsapp || primaryPhone) && (
                    <a
                      href={primaryWa}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-whatsapp text-xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.about.waText}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="glass-dark flex flex-col justify-between bg-gradient-to-br from-[#06181F] to-[#0B2B36] p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <span className="glass-pill border-white/20 bg-white/10 text-[#BAEBF0]">
                  {lang === "te"
                    ? settings.secondaryContact?.roleTe || "ఫీల్డ్ సర్వే కోఆర్డినేటర్"
                    : settings.secondaryContact?.role || "Field Survey Coordinator"}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {settings.secondaryContact?.name || "K. Ramesh"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBE0E3]">
                  {lang === "te"
                    ? "గ్రామాలు, మండలాలకు ఫీల్డ్ సర్వే విజిట్లు షెడ్యూల్ చేయడం మరియు రైతులకు సహాయం చేయడం."
                    : "Coordinates on-site field visits across Telangana & Andhra Pradesh districts with direct WhatsApp support."}
                </p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {secondaryTel && isConfiguredValue(secondaryPhone) && (
                  <a href={secondaryTel} className="btn-call w-full justify-center text-sm">
                    <Phone className="h-4 w-4" />
                    <span>{formatPhoneDisplay(secondaryPhone)}</span>
                  </a>
                )}
                {secondaryWa && isConfiguredValue(settings.secondaryContact?.whatsapp || secondaryPhone) && (
                  <a
                    href={secondaryWa}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp w-full justify-center text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp {settings.secondaryContact?.name || "K. Ramesh"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT / SURVEY BOOKING FORM */}
      <section
        id="book-survey"
        className="relative overflow-hidden border-t border-[#0A2128]/[0.07] bg-[#E4EEEE] py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#28B8CC]/15 blur-3xl"
        />
        <div className="container-shell relative z-10">
          <div className="max-w-2xl">
            <span className="meta-label inline-flex items-center gap-1.5">
              <CalendarCheck2 className="h-4 w-4 text-[#C4511D]" /> {t.booking.label}
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
              {t.booking.title}
            </h2>
            <p className="mt-2.5 text-base text-[#38535B]">{t.booking.subtitle}</p>
          </div>

          <div className="mt-9 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="glass-surface space-y-4 p-6">
                <div className="rounded-2xl border border-[#0A2128]/[0.07] bg-white/80 p-4 backdrop-blur-md">
                  <p className="text-xs font-semibold text-[#0B6E87]">
                    {settings.primaryAdvisor?.title || "Assistant Professor (Geology)"}
                  </p>
                  <p className="mt-0.5 text-lg font-semibold text-[#0A2128]">
                    {settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {primaryTel && isConfiguredValue(primaryPhone) && (
                      <a href={primaryTel} className="btn-call text-xs">
                        <Phone className="h-4 w-4" /> {formatPhoneDisplay(primaryPhone)}
                      </a>
                    )}
                    {primaryWa && isConfiguredValue(settings.whatsapp || primaryPhone) && (
                      <a
                        href={primaryWa}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-whatsapp text-xs"
                      >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                    )}
                  </div>
                </div>

                {isConfiguredValue(secondaryPhone) && (
                  <div className="rounded-2xl border border-[#0A2128]/[0.07] bg-white/80 p-4 backdrop-blur-md">
                    <p className="text-xs font-semibold text-[#0B6E87]">
                      {lang === "te"
                        ? settings.secondaryContact?.roleTe || "ఫీల్డ్ సర్వే కోఆర్డినేటర్"
                        : settings.secondaryContact?.role || "Field Survey Coordinator"}
                    </p>
                    <p className="mt-0.5 text-lg font-semibold text-[#0A2128]">
                      {settings.secondaryContact?.name || "K. Ramesh"}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {secondaryTel && (
                        <a href={secondaryTel} className="btn-call text-xs">
                          <Phone className="h-4 w-4" /> {formatPhoneDisplay(secondaryPhone)}
                        </a>
                      )}
                      {secondaryWa && (
                        <a
                          href={secondaryWa}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-whatsapp text-xs"
                        >
                          <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-2.5 border-t border-[#0A2128]/[0.08] pt-4 text-xs text-[#38535B]">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#0B6E87]" />
                    <span>
                      <strong className="font-semibold text-[#0A2128]">
                        {t.booking.hoursLabel}:{" "}
                      </strong>
                      {settings.businessHours || "Monday – Sunday: 9:00 AM – 7:00 PM"}
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <span>
                      <strong className="font-semibold text-[#0A2128]">
                        {t.booking.areasLabel}:{" "}
                      </strong>
                      {lang === "te"
                        ? "తెలంగాణ & ఆంధ్రప్రదేశ్ అంతటా (అందుబాటును బట్టి)"
                        : "Across Telangana & Andhra Pradesh (subject to availability)"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (FINAL MAIN SECTION BEFORE FOOTER) */}
      <section id="faq" className="border-t border-[#0A2128]/[0.07] bg-[#F2F7F6] py-16 sm:py-24">
        <div className="container-shell max-w-4xl">
          <div className="text-center">
            <span className="meta-label justify-center">{t.faq.label}</span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A2128] sm:text-4xl">
              {t.faq.title}
            </h2>
            <p className="mt-2 text-base text-[#38535B]">{t.faq.subtitle}</p>
          </div>

          <div className="mt-9 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq._id;
              const q = lang === "te" && faq.questionTe ? faq.questionTe : faq.question;
              const a = lang === "te" && faq.answerTe ? faq.answerTe : faq.answer;

              return (
                <div key={faq._id} className="glass-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq._id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium text-[#0A2128] transition-colors hover:bg-white/60"
                  >
                    <span className="text-sm sm:text-base">{q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0B6E87] transition-transform duration-200 ease-apple ${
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
                        transition={{ duration: 0.25, ease: APPLE_EASE }}
                        className="overflow-hidden border-t border-[#0A2128]/[0.07] bg-white/55 px-6 py-4 text-sm leading-relaxed text-[#38535B]"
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
    </>
  );
}
