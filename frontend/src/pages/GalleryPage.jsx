import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Clock, Expand, Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SEO } from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { apiFetch, resolveMediaUrl } from "../services/api";

const GALLERY_CATEGORIES = [
  "All",
  "Field Survey Activities",
  "Agricultural Land",
  "Survey Instruments",
  "Team / Professionals",
  "Completed Fieldwork",
];

const CATEGORY_LABELS_TE = {
  All: "అన్నీ",
  "Field Survey Activities": "ఫీల్డ్ సర్వే కార్యకలాపాలు",
  "Agricultural Land": "వ్యవసాయ భూములు",
  "Survey Instruments": "సర్వే పరికరాలు",
  "Team / Professionals": "మా టీమ్ / నిపుణులు",
  "Completed Fieldwork": "పూర్తయిన ఫీల్డ్ వర్క్",
};

export function GalleryPage() {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const { data: galleryRes, isLoading } = useQuery({
    queryKey: ["public-gallery", selectedCategory],
    queryFn: () => {
      const qs =
        selectedCategory === "All"
          ? "?limit=60"
          : `?category=${encodeURIComponent(selectedCategory)}&limit=60`;
      return apiFetch(`/gallery${qs}`);
    },
  });

  const gallery = galleryRes?.data || [];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, gallery.length]);

  const activeLightboxItem = lightboxIndex !== null ? gallery[lightboxIndex] : null;

  return (
    <>
      <SEO
        title={
          lang === "te"
            ? "బోర్ పాయింట్ సర్వే గ్యాలరీ | ఫీల్డ్ ఫోటోలు"
            : "Bore Point Survey Gallery | Fieldwork & Agricultural Land Photographs"
        }
        description="Browse field survey activities, agricultural land inspections, survey instruments, and fieldwork photographs across Telangana and Andhra Pradesh."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#28B8CC]/15 blur-3xl"
        />
        <div className="container-shell relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">
              {lang === "te" ? "ఫీల్డ్ ఫోటో గ్యాలరీ" : "Fieldwork Gallery"}
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {lang === "te"
                ? "సర్వే ఫీల్డ్ వర్క్ & పరికరాల ఫోటోలు"
                : "Field Surveys & Equipment Gallery"}
            </h1>
            <p className="mt-3 text-base text-[#CBE0E3] sm:text-lg">
              {lang === "te"
                ? "వ్యవసాయ భూములు, ఫీల్డ్ సర్వే కార్యకలాపాలు, సర్వే పరికరాలు మరియు నిపుణుల బృందం ఫోటోలు."
                : "Visual overview of agricultural land surveys, field inspection activities, survey instruments, and our field team."}
            </p>
          </div>

          <div className="glass-dark inline-flex items-center gap-2.5 self-start border-white/15 bg-white/10 px-4 py-2.5 text-xs text-white">
            <Clock className="h-4 w-4 shrink-0 text-[#28B8CC]" />
            <div>
              <p className="font-medium text-[#6FE0EC]">
                {lang === "te" ? "పని వేళలు" : "Working Hours"}
              </p>
              <p className="font-semibold">Monday – Sunday: 9:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-shell">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery category filters"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const label = lang === "te" ? CATEGORY_LABELS_TE[category] || category : category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-9 rounded-full px-4 text-xs font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#0B6E87] text-white shadow-sm"
                      : "border border-[#0A2128]/10 bg-white/80 text-[#38535B] backdrop-blur-sm hover:border-[#0B6E87]/40 hover:text-[#0A2128]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20 text-[#587179]">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {lang === "te" ? "ఫోటోలు లోడ్ అవుతున్నాయి..." : "Loading gallery..."}
            </div>
          ) : gallery.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-[#0A2128]/15 bg-white p-12 text-center text-sm text-[#587179]">
              {lang === "te"
                ? "ఈ విభాగంలో ప్రస్తుతం ఫోటోలు లేవు."
                : `No published photographs found in "${selectedCategory}" yet.`}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item, idx) => {
                const title = lang === "te" && item.titleTe ? item.titleTe : item.title;
                const caption = lang === "te" && item.captionTe ? item.captionTe : item.caption;
                return (
                  <figure
                    key={item._id}
                    className="surface-card group flex flex-col overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#0A2128]/[0.06] bg-[#06181F]/5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E87]"
                      aria-label={`Open ${title} in lightbox`}
                    >
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 top-3 rounded-xl bg-[#06181F]/75 p-2 text-white opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                    <figcaption className="flex-1 p-5">
                      <span className="text-xs font-medium text-[#0B6E87]">
                        {lang === "te" ? CATEGORY_LABELS_TE[item.category] || item.category : item.category}
                      </span>
                      <h2 className="mt-1 text-base font-semibold text-[#0A2128]">{title}</h2>
                      {caption && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#38535B]">{caption}</p>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0A2128] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-3 top-3 z-10 rounded-lg bg-black/70 p-2 text-white hover:bg-black"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex max-h-[70vh] items-center justify-center bg-black/60">
              <img
                src={resolveMediaUrl(activeLightboxItem.imageUrl)}
                alt={activeLightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length)
                    }
                    className="absolute left-3 rounded-lg border border-white/15 bg-black/70 p-2 text-white hover:bg-[#0B6E87]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % gallery.length)}
                    className="absolute right-3 rounded-lg border border-white/15 bg-black/70 p-2 text-white hover:bg-[#0B6E87]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 p-5 text-white">
              <span className="text-xs text-[#BAEBF0]">{activeLightboxItem.category}</span>
              <h3 className="mt-1 text-lg font-semibold">
                {lang === "te" && activeLightboxItem.titleTe
                  ? activeLightboxItem.titleTe
                  : activeLightboxItem.title}
              </h3>
              {activeLightboxItem.caption && (
                <p className="mt-1 text-sm text-[#CBE0E3]">
                  {lang === "te" && activeLightboxItem.captionTe
                    ? activeLightboxItem.captionTe
                    : activeLightboxItem.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
