import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Loader2,
  MapPin,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { inferMediaType } from "../utils/media";

const FALLBACK_STORY_IMAGE = "/images/service-agricultural-land.jpg";

export function SuccessStoriesGrid({ limit = 6 }) {
  const { lang, t } = useLanguage();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["public-success-stories"],
    queryFn: () => apiFetch("/success-stories"),
  });

  if (isLoading) {
    return (
      <div className="glass-surface flex items-center justify-center gap-2.5 p-10 text-sm text-[#38535B]">
        <Loader2 className="h-4 w-4 animate-spin text-[#0B6E87]" />
        <span>
          {lang === "te" ? "విజయ గాథలు లోడ్ అవుతున్నాయి..." : "Loading success stories..."}
        </span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="glass-surface flex flex-col items-center justify-center gap-3 p-8 text-center">
        <p className="text-sm font-medium text-[#0A2128]">
          {lang === "te"
            ? "విజయ గాథలను లోడ్ చేయలేకపోయాము."
            : "Could not load success stories right now."}
        </p>
        <button type="button" onClick={() => refetch()} className="btn-secondary text-xs">
          {lang === "te" ? "మళ్ళీ ప్రయత్నించండి" : "Retry"}
        </button>
      </div>
    );
  }

  const rawStories = Array.isArray(data?.data) ? data.data : [];
  const stories = rawStories.slice(0, limit);

  if (stories.length === 0) {
    return (
      <div className="glass-surface grid items-center gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0B6E87]/10 px-3 py-1 text-xs font-medium text-[#0B6E87]">
            <ShieldCheck className="h-4 w-4 text-[#0B6E87]" />
            <span>{lang === "te" ? "నిజాయితీ నిబంధన" : "Verified Field Records Only"}</span>
          </div>
          <h3 className="text-xl font-semibold text-[#0A2128]">{t.stories.emptyTitle}</h3>
          <p className="text-sm leading-relaxed text-[#38535B]">{t.stories.emptyBody}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/contact" className="btn-primary">
              {t.stories.emptyAction} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/gallery" className="btn-secondary">
              {t.nav.gallery}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
          {[
            {
              step: "1",
              title: t.stories.beforeLabel,
              sub: lang === "te" ? "భూమి పరిశీలన" : "Site inspection",
            },
            {
              step: "2",
              title: t.stories.markedLabel,
              sub: lang === "te" ? "పాయింట్ మార్కింగ్" : "Point marked",
            },
            {
              step: "3",
              title: t.stories.outcomeLabel,
              sub: lang === "te" ? "ఫీల్డ్ రికార్డు" : "Field outcome",
            },
          ].map((box) => (
            <div
              key={box.step}
              className="flex flex-col justify-between rounded-2xl border border-[#0A2128]/[0.07] bg-white/80 p-3 text-center backdrop-blur-md"
            >
              <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#06181F] text-xs font-semibold text-[#28B8CC]">
                {box.step}
              </span>
              <p className="mt-2 text-xs font-semibold text-[#0A2128]">{box.title}</p>
              <p className="mt-0.5 text-[11px] text-[#587179]">{box.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {stories.map((story, idx) => {
        const title = lang === "te" && story.titleTe ? story.titleTe : story.title;
        const beforeText =
          lang === "te" && story.beforeSurveyNoteTe
            ? story.beforeSurveyNoteTe
            : story.beforeSurveyNote;
        const markedText =
          lang === "te" && story.pointMarkedNoteTe
            ? story.pointMarkedNoteTe
            : story.pointMarkedNote;
        const outcomeText =
          lang === "te" && story.outcomeNoteTe ? story.outcomeNoteTe : story.outcomeNote;
        const isVideo =
          Boolean(story.mediaUrl) && inferMediaType(story.mediaUrl, story.mediaType) === "video";
        const locationLabel = [story.village, story.mandal, story.district]
          .filter(Boolean)
          .join(", ");

        return (
          <article
            key={story._id || `${story.title || "story"}-${idx}`}
            className="surface-card flex flex-col overflow-hidden hover:shadow-elevated"
          >
            <div className="relative h-56 overflow-hidden bg-[#06181F]">
              {isVideo ? (
                <video
                  src={resolveMediaUrl(story.mediaUrl)}
                  poster={story.posterUrl ? resolveMediaUrl(story.posterUrl) : undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={resolveMediaUrl(story.mediaUrl || FALLBACK_STORY_IMAGE)}
                  alt={locationLabel ? `${title} - ${locationLabel}` : title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fallbackApplied) return;
                    e.currentTarget.dataset.fallbackApplied = "1";
                    e.currentTarget.src = FALLBACK_STORY_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-apple hover:scale-[1.03]"
                />
              )}
              <span className="glass-pill absolute left-3 top-3 border-white/20 bg-[#06181F]/75 text-[11px] text-white">
                {isVideo ? (
                  <PlayCircle className="h-3.5 w-3.5 text-[#28B8CC]" />
                ) : (
                  <Droplets className="h-3.5 w-3.5 text-[#28B8CC]" />
                )}
                {story.landType}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              {locationLabel && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#0B6E87]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{locationLabel}</span>
                </div>
              )}

              <h3 className="mt-1.5 text-lg font-semibold text-[#0A2128]">{title}</h3>

              {(story.depthFound || story.waterYield) && (
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-[#F2F7F6] p-3 text-xs">
                  <div>
                    <span className="text-[#587179]">{t.stories.depthLabel}:</span>
                    <p className="font-semibold text-[#0A2128]">{story.depthFound || "-"}</p>
                  </div>
                  <div>
                    <span className="text-[#587179]">{t.stories.yieldLabel}:</span>
                    <p className="font-semibold text-[#0B6E87]">{story.waterYield || "-"}</p>
                  </div>
                </div>
              )}

              <div className="mt-4 space-y-2 text-xs text-[#38535B]">
                {beforeText && (
                  <p>
                    <strong className="font-semibold text-[#0A2128]">
                      {t.stories.beforeLabel}:
                    </strong>{" "}
                    {beforeText}
                  </p>
                )}
                {markedText && (
                  <p>
                    <strong className="font-semibold text-[#0B6E87]">
                      {t.stories.markedLabel}:
                    </strong>{" "}
                    {markedText}
                  </p>
                )}
                {outcomeText && (
                  <p>
                    <strong className="font-semibold text-[#0F766E]">
                      {t.stories.outcomeLabel}:
                    </strong>{" "}
                    {outcomeText}
                  </p>
                )}
              </div>

              {story.farmerName && story.permissionGranted && (
                <div className="mt-auto pt-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#587179]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                    {story.farmerName} ({t.stories.permissionPrefix})
                  </p>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
