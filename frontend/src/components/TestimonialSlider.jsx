import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, Quote, ShieldCheck, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { apiFetch } from "../services/api";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { settings } = useSettings();
  const { lang, t } = useLanguage();

  const { data } = useQuery({
    queryKey: ["public-testimonials"],
    queryFn: () => apiFetch("/testimonials"),
  });

  const items = data?.data || [];

  useEffect(() => {
    if (items.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [items.length, paused]);

  if (items.length === 0) {
    return (
      <div className="grid gap-6 md:grid-cols-12">
        <div className="surface-card flex flex-col justify-between p-7 md:col-span-8">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#E4EEEE] px-3 py-1 text-xs font-medium text-[#0B6E87]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0B6E87]" />
              {lang === "te" ? "నిర్ధారించిన అభిప్రాయాలు మాత్రమే" : "Verified Reviews Policy"}
            </div>
            <h3 className="mt-4 text-xl font-semibold text-[#0A2128]">{t.testimonials.emptyTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#38535B]">
              {t.testimonials.emptyDesc}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              {t.nav.bookSurvey}
            </Link>
            {settings.googleReviewsUrl && (
              <a
                href={settings.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                {t.testimonials.googleBtn}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="surface-card flex flex-col justify-between border-[#0B6E87] bg-[#0B6E87] p-7 text-white md:col-span-4">
          <div>
            <div className="flex items-center gap-1 text-[#E5B869]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              {lang === "te"
                ? "తెలంగాణ & ఏపీ రైతుల నమ్మకం"
                : "Serving Farmers & Owners Honestly"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#CBE0E3]">
              {lang === "te"
                ? "రైతులు, ఇంటి స్థల యజమానుల నిజమైన వీడియోలు మరియు అభిప్రాయాలను అడ్మిన్ ద్వారా నిర్ధారించిన తర్వాత ఇక్కడ చూపిస్తాము."
                : "Verified farmer and plot owner reviews with village & district details appear here once published by Admin."}
            </p>
          </div>
          <Link
            to="/success-stories"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#6FE0EC] hover:underline"
          >
            {t.nav.successStories} &rarr;
          </Link>
        </div>
      </div>
    );
  }

  const activeItem = items[index % items.length];
  const displayQuote = lang === "te" && activeItem.quoteTe ? activeItem.quoteTe : activeItem.quote;
  const ratingCount = Math.min(5, Math.max(1, Number(activeItem.rating || 5)));

  return (
    <div
      className="surface-card p-6 sm:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Quote className="h-7 w-7 text-[#0B6E87]" strokeWidth={1.75} />
          <div className="flex items-center gap-1 text-[#C88A2E]" aria-label={`${ratingCount} out of 5 stars`}>
            {Array.from({ length: ratingCount }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {settings.googleReviewsUrl && (
            <a
              href={settings.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 rounded-lg border border-[#0A2128]/15 px-3 py-1.5 text-xs font-medium text-[#0A2128] hover:bg-[#F2F7F6] sm:inline-flex"
            >
              {t.testimonials.googleBtn} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0A2128]/15 text-[#0A2128] hover:bg-[#F2F7F6]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0A2128]/15 text-[#0A2128] hover:bg-[#F2F7F6]"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeItem._id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <blockquote className="mt-5 text-base leading-relaxed text-[#0A2128] sm:text-lg">
            &ldquo;{displayQuote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A2128]/[0.08] pt-4">
            <div>
              <p className="text-sm font-semibold text-[#0A2128]">{activeItem.authorName}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#38535B]">
                <MapPin className="h-3.5 w-3.5 text-[#0B6E87]" />
                <span>{activeItem.propertyType}</span>
                {(activeItem.village || activeItem.district || activeItem.location) && (
                  <span>
                    •{" "}
                    {[activeItem.village, activeItem.district || activeItem.location]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                )}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {items.length > 1 && (
        <div className="mt-4 flex items-center gap-1.5" role="tablist" aria-label="Testimonial slides">
          {items.map((item, i) => (
            <button
              key={item._id}
              type="button"
              role="tab"
              aria-selected={i === index % items.length}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-[width,background-color] duration-150 ${
                i === index % items.length ? "w-6 bg-[#0B6E87]" : "w-2 bg-[#0A2128]/20"
              }`}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
