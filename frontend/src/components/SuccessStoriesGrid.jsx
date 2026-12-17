import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Droplets, MapPin, PlayCircle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { apiFetch, resolveMediaUrl } from "../services/api";

export function SuccessStoriesGrid({ limit = 6 }) {
    const { lang, t } = useLanguage();

    const { data } = useQuery({
        queryKey: ["public-success-stories"],
        queryFn: () => apiFetch("/success-stories"),
    });

    const stories = (data?.data || []).slice(0, limit);

  if (stories.length === 0) {
    return (
      <div className="surface-card grid items-center gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#F0EEE8] px-3 py-1 text-xs font-medium text-[#0F5C4D]">
            <ShieldCheck className="h-4 w-4 text-[#0F5C4D]" />
            <span>{lang === "te" ? "నిజాయితీ నిబంధన" : "Verified Field Records Only"}</span>
          </div>
          <h3 className="text-xl font-semibold text-[#1A2421]">{t.stories.emptyTitle}</h3>
          <p className="text-sm leading-relaxed text-[#4F5B56]">{t.stories.emptyBody}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/contact" className="btn-primary">
              {t.nav.bookSurvey}
            </Link>
            <Link to="/how-it-works" className="btn-secondary">
              {t.stories.emptyAction} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
          {[
            {
              step: "1",
              title: t.stories.beforeLabel,
              sub: lang === "te" ? "భూమి పరిశీలన" : "Dry land check",
            },
            {
              step: "2",
              title: t.stories.markedLabel,
              sub: lang === "te" ? "పాయింట్ మార్కింగ్" : "Aquifer Point",
            },
            {
              step: "3",
              title: t.stories.outcomeLabel,
              sub: lang === "te" ? "బోర్ నీటి వీడియో" : "Flow Video Slot",
            },
          ].map((box) => (
            <div
              key={box.step}
              className="flex flex-col justify-between rounded-lg border border-[#1A2421]/[0.08] bg-[#F7F6F2] p-3 text-center"
            >
              <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#0F5C4D] text-xs font-semibold text-white">
                {box.step}
              </span>
              <p className="mt-2 text-xs font-semibold text-[#1A2421]">{box.title}</p>
              <p className="mt-0.5 text-[11px] text-[#6F7B76]">{box.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => {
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

        return (
          <article key={story._id} className="surface-card flex flex-col overflow-hidden">
            <div className="relative h-56 overflow-hidden bg-[#111917]">
              {story.mediaType === "video" && story.mediaUrl ? (
                <video
                  src={resolveMediaUrl(story.mediaUrl)}
                  poster={story.posterUrl ? resolveMediaUrl(story.posterUrl) : undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={resolveMediaUrl(story.mediaUrl || "/images/service-agricultural-land.jpg")}
                  alt={`${title} - ${story.village}, ${story.district}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#111917]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                {story.mediaType === "video" ? (
                  <PlayCircle className="h-3.5 w-3.5 text-[#86C7B9]" />
                ) : (
                  <Droplets className="h-3.5 w-3.5 text-[#86C7B9]" />
                )}
                {story.landType}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#1B6CA8]">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {[story.village, story.mandal, story.district].filter(Boolean).join(", ")}
                </span>
              </div>

              <h3 className="mt-1.5 text-lg font-semibold text-[#1A2421]">{title}</h3>

              {(story.depthFound || story.waterYield) && (
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[#F7F6F2] p-3 text-xs">
                  <div>
                    <span className="text-[#6F7B76]">{t.stories.depthLabel}:</span>
                    <p className="font-semibold text-[#1A2421]">{story.depthFound || "-"}</p>
                  </div>
                  <div>
                    <span className="text-[#6F7B76]">{t.stories.yieldLabel}:</span>
                    <p className="font-semibold text-[#1B6CA8]">{story.waterYield || "-"}</p>
                  </div>
                </div>
              )}

              <div className="mt-4 space-y-2 text-xs text-[#4F5B56]">
                {beforeText && (
                  <p>
                    <strong className="font-semibold text-[#1A2421]">{t.stories.beforeLabel}:</strong> {beforeText}
                  </p>
                )}
                {markedText && (
                  <p>
                    <strong className="font-semibold text-[#1B6CA8]">{t.stories.markedLabel}:</strong> {markedText}
                  </p>
                )}
                {outcomeText && (
                  <p>
                    <strong className="font-semibold text-[#0F5C4D]">{t.stories.outcomeLabel}:</strong> {outcomeText}
                  </p>
                )}
              </div>

              {story.farmerName && story.permissionGranted && (
                <div className="mt-auto pt-4">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6F7B76]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1A7F4B]" />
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

