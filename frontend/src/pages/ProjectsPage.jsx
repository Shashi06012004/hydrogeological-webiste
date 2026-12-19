import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Expand, Loader2, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SEO } from "../components/SEO";
import { apiFetch, resolveMediaUrl } from "../services/api";

const GALLERY_CATEGORIES = [
  "All",
  "Field Survey Activities",
  "Agricultural Land",
  "Survey Instruments",
  "Team / Professionals",
  "Completed Fieldwork",
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const { data: galleryRes, isLoading: galleryLoading } = useQuery({
    queryKey: ["public-gallery", selectedCategory],
    queryFn: () => {
      const qs =
        selectedCategory === "All"
          ? "?limit=60"
          : `?category=${encodeURIComponent(selectedCategory)}&limit=60`;
      return apiFetch(`/gallery${qs}`);
    },
  });

  const { data: projectsRes } = useQuery({
    queryKey: ["public-projects"],
    queryFn: () => apiFetch("/projects"),
  });

  const gallery = galleryRes?.data || [];
  const projects = projectsRes?.data || [];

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
        title="Projects & Fieldwork Gallery"
        description="Browse verified groundwater survey projects, surveying equipment photographs, fieldwork visuals, and survey profile categories."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">Visual portfolio</p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Projects &amp; Fieldwork Gallery
          </h1>
          <p className="mt-4 text-base text-[#CBE0E3] sm:text-lg">
            Explore our surveying equipment, field assessments, agricultural and residential surveys,
            and verified project documentation.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="container-shell">
          {projects.length > 0 && (
            <div className="mb-14">
              <h2 className="font-display text-2xl font-semibold text-[#0A2128]">
                Verified field projects
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <article
                    key={project._id}
                    id={project.slug}
                    className="surface-card flex flex-col overflow-hidden"
                  >
                    {project.images?.[0] && (
                      <div className="aspect-[16/10] border-b border-[#0A2128]/[0.06] bg-[#06181F]">
                        <img
                          src={resolveMediaUrl(project.images[0].url)}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs text-[#587179]">{project.category}</span>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0A2128]">
                        {project.title}
                      </h3>
                      {project.location && project.isVerified && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#38535B]">
                          <MapPin className="h-3.5 w-3.5 text-[#0B6E87]" strokeWidth={1.5} />
                          {project.location}
                        </p>
                      )}
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#38535B]">
                        {project.description}
                      </p>
                      {project.equipmentUsed?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.equipmentUsed.map((eq) => (
                            <span
                              key={eq}
                              className="rounded-md border border-[#0A2128]/[0.08] bg-[#E4EEEE] px-2.5 py-1 font-mono text-[11px] text-[#0A2128]"
                            >
                              {eq}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#0A2128]">
              Photo &amp; survey gallery
            </h2>
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery category filters"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#0B6E87] text-white"
                      : "border border-[#0A2128]/10 bg-white text-[#38535B] hover:border-[#0A2128]/20 hover:text-[#0A2128]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {galleryLoading ? (
            <div className="flex items-center justify-center py-20 text-[#587179]">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" strokeWidth={1.5} /> Loading gallery
            </div>
          ) : gallery.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-[#0A2128]/15 bg-white p-12 text-center text-sm text-[#587179]">
              No published images found in the &ldquo;{selectedCategory}&rdquo; category yet.
            </div>
          ) : (
            <div className="mt-8 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {gallery.map((item, idx) => (
                <figure
                  key={item._id}
                  className="surface-card group break-inside-avoid overflow-hidden flex flex-col transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#0A2128]/[0.06] bg-[#06181F] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E87]"
                    aria-label={`Open ${item.title} in lightbox`}
                  >
                    <img
                      src={resolveMediaUrl(item.imageUrl)}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-3 top-3 rounded-lg bg-[#06181F]/80 p-2 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    {item.isPlaceholder && (
                      <span className="absolute left-3 top-3 rounded-md bg-[#06181F]/90 px-2 py-0.5 font-mono text-[11px] text-[#CBE0E3]">
                        Placeholder
                      </span>
                    )}
                  </button>
                  <figcaption className="flex-1 p-5">
                    <span className="text-xs text-[#587179]">{item.category}</span>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#0A2128]">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#38535B]">
                        {item.caption}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#06181F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-3 top-3 z-10 rounded-lg bg-[#06181F]/85 p-2 text-white hover:bg-[#0B2B36]"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="relative flex max-h-[70vh] items-center justify-center bg-[#06181F]">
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
                    className="absolute left-3 rounded-lg border border-white/10 bg-[#0B2B36]/90 p-2 text-white hover:bg-[#0B6E87]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % gallery.length)}
                    className="absolute right-3 rounded-lg border border-white/10 bg-[#0B2B36]/90 p-2 text-white hover:bg-[#0B6E87]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/[0.08] p-5 text-white">
              <span className="text-xs text-[#6FE0EC]">{activeLightboxItem.category}</span>
              <h3 className="mt-1 font-display text-lg font-semibold">{activeLightboxItem.title}</h3>
              {activeLightboxItem.caption && (
                <p className="mt-1 text-sm text-[#CBE0E3]">{activeLightboxItem.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
