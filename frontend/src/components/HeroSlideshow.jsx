import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveMediaUrl } from "../services/api";
import { inferMediaType } from "../utils/media";
import { APPLE_EASE } from "./MotionPrimitives";

const STRATUM_EASE = [0.22, 1, 0.36, 1];

export function HeroSlideshow({ slides = [], lang = "en", children }) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasTransitioned, setHasTransitioned] = useState(false);
  const [videoErrorMap, setVideoErrorMap] = useState({});
  const videoRef = useRef(null);
  const touchStartX = useRef(null);
  const progressRaf = useRef(null);
  const slideStartRef = useRef(Date.now());

  const safeCount = slides.length;
  const currentIdx = safeCount > 0 ? activeIndex % safeCount : 0;
  const activeSlide = slides[currentIdx] || null;
  const activeMediaType = activeSlide
    ? inferMediaType(activeSlide.url, activeSlide.mediaType)
    : "image";
  const isVideoSlide = activeMediaType === "video" && !videoErrorMap[activeSlide?.id || currentIdx];
  const slideDurationMs = Math.max(3, Number(activeSlide?.durationSeconds || 6)) * 1000;

  const goToSlide = useCallback(
    (nextIndex, forcedDir) => {
      if (safeCount <= 1) return;
      const wrapped = ((nextIndex % safeCount) + safeCount) % safeCount;
      const dir = forcedDir ?? (wrapped >= currentIdx ? 1 : -1);
      setDirection(dir);
      setActiveIndex(wrapped);
      setHasTransitioned(true);
      setProgress(0);
      slideStartRef.current = Date.now();
    },
    [safeCount, currentIdx]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIdx + 1, 1);
  }, [goToSlide, currentIdx]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIdx - 1, -1);
  }, [goToSlide, currentIdx]);

  // Reset index when slide list shrinks
  useEffect(() => {
    if (safeCount > 0 && activeIndex >= safeCount) {
      setActiveIndex(0);
      setProgress(0);
    }
  }, [safeCount, activeIndex]);

  // Image auto-advance & smooth progress bar
  useEffect(() => {
    if (safeCount <= 1 || isPaused || prefersReduced || isVideoSlide) {
      if (progressRaf.current) cancelAnimationFrame(progressRaf.current);
      return;
    }

    slideStartRef.current = Date.now() - (progress / 100) * slideDurationMs;

    const tick = () => {
      const elapsed = Date.now() - slideStartRef.current;
      const pct = Math.min(100, (elapsed / slideDurationMs) * 100);
      setProgress(pct);
      if (elapsed >= slideDurationMs) {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % safeCount);
        setHasTransitioned(true);
        setProgress(0);
        slideStartRef.current = Date.now();
      } else {
        progressRaf.current = requestAnimationFrame(tick);
      }
    };

    progressRaf.current = requestAnimationFrame(tick);
    return () => {
      if (progressRaf.current) cancelAnimationFrame(progressRaf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, safeCount, isPaused, prefersReduced, isVideoSlide, slideDurationMs]);

  // Sync video play/pause and mute state
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isVideoSlide) return;
    vid.muted = isMuted;
    if (isPaused || prefersReduced) {
      vid.pause();
    } else {
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    }
  }, [isPaused, isMuted, isVideoSlide, currentIdx, prefersReduced]);

  const handleVideoTimeUpdate = (e) => {
    const vid = e.currentTarget;
    if (vid.duration && Number.isFinite(vid.duration) && vid.duration > 0) {
      setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
    }
  };

  const handleVideoEnded = () => {
    if (safeCount > 1 && !isPaused) {
      handleNext();
    }
  };

  const handleVideoError = () => {
    const key = activeSlide?.id || currentIdx;
    setVideoErrorMap((prev) => ({ ...prev, [key]: true }));
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") handleNext();
    if (e.key === "ArrowLeft") handlePrev();
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || safeCount <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const activeLabel =
    lang === "te" && activeSlide?.labelTe ? activeSlide.labelTe : activeSlide?.label || "";
  const formattedIndex = String(currentIdx + 1).padStart(2, "0");
  const formattedTotal = String(safeCount).padStart(2, "0");

  return (
    <section
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={lang === "te" ? "బోర్ పాయింట్ సర్వే స్లైడ్‌షో" : "Bore Point Survey Slideshow"}
      className="relative flex min-h-[600px] flex-col justify-between overflow-hidden bg-[#06181F] text-white outline-none sm:min-h-[660px] lg:min-h-[720px]"
    >
      {/* Full-bleed panoramic slideshow media layer (photos + videos) */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          {activeSlide && (
            <motion.div
              key={`${activeSlide.id || currentIdx}-${activeSlide.url}`}
              custom={direction}
              initial={
                prefersReduced
                  ? { opacity: 0, zIndex: 2 }
                  : {
                      opacity: 1,
                      zIndex: 2,
                      clipPath:
                        direction >= 0
                          ? "inset(0% 0% 0% 100%)"
                          : "inset(0% 100% 0% 0%)",
                      scale: 1.06,
                    }
              }
              animate={{
                opacity: 1,
                zIndex: 2,
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
              }}
              exit={
                prefersReduced
                  ? { opacity: 0, zIndex: 1 }
                  : {
                      opacity: 1,
                      zIndex: 1,
                      scale: 1.02,
                      transition: { duration: 1.0, ease: APPLE_EASE },
                    }
              }
              transition={{
                clipPath: { duration: 0.95, ease: STRATUM_EASE },
                opacity: { duration: 0.55, ease: APPLE_EASE },
                scale: { duration: slideDurationMs / 1000 + 0.95, ease: "linear" },
              }}
              className="absolute inset-0 h-full w-full will-change-transform"
            >
              {isVideoSlide ? (
                <video
                  ref={videoRef}
                  src={resolveMediaUrl(activeSlide.url)}
                  poster={activeSlide.posterUrl ? resolveMediaUrl(activeSlide.posterUrl) : undefined}
                  autoPlay={!prefersReduced}
                  muted={isMuted}
                  loop={safeCount <= 1}
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleVideoTimeUpdate}
                  onEnded={handleVideoEnded}
                  onError={handleVideoError}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <img
                  src={resolveMediaUrl(
                    videoErrorMap[activeSlide.id || currentIdx] && activeSlide.posterUrl
                      ? activeSlide.posterUrl
                      : activeSlide.url
                  )}
                  alt={activeSlide.alt || activeLabel || "Bore point survey"}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle seismic scan seam line sweeping with slide wipe */}
        {!prefersReduced && safeCount > 1 && hasTransitioned && (
          <motion.div
            key={`seam-${activeSlide?.id || currentIdx}`}
            aria-hidden="true"
            initial={{
              left: direction >= 0 ? "100%" : "0%",
              opacity: 0.85,
            }}
            animate={{
              left: direction >= 0 ? "0%" : "100%",
              opacity: 0,
            }}
            transition={{ duration: 0.95, ease: STRATUM_EASE }}
            className="pointer-events-none absolute inset-y-0 z-[3] w-[2px] bg-gradient-to-b from-transparent via-[#6FE0EC]/80 to-transparent shadow-[0_0_18px_rgba(40,184,204,0.85)]"
          />
        )}

        {/* High-transparency directional mineral-teal scrim so photos & videos stay vivid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4]"
          style={{
            background:
              "linear-gradient(96deg, rgba(6, 24, 31, 0.56) 0%, rgba(6, 24, 31, 0.28) 38%, rgba(6, 24, 31, 0.05) 68%, rgba(6, 24, 31, 0.1) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4]"
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 24, 31, 0.24) 0%, rgba(6, 24, 31, 0) 20%, rgba(6, 24, 31, 0) 64%, rgba(6, 24, 31, 0.64) 100%)",
          }}
        />
      </div>

      {/* Main editorial hero content (open canvas, NO right-side box) */}
      <div className="container-shell relative z-10 flex flex-1 items-center py-14 sm:py-20 lg:py-24">
        <div className="max-w-2xl">{children}</div>
      </div>

      {/* Minimalist floating stratum timeline rail at bottom (NO boxed card) */}
      {safeCount > 0 && (
        <div className="container-shell relative z-10 pb-6 pt-2 sm:pb-7">
          {/* Segmented aquifer hairline progress track */}
          {safeCount > 1 && (
            <div
              className="mb-4 flex items-center gap-1.5 sm:gap-2"
              role="tablist"
              aria-label={lang === "te" ? "స్లైడ్‌లు ఎంచుకోండి" : "Choose slideshow slide"}
            >
              {slides.map((slide, idx) => {
                const isActive = idx === currentIdx;
                const isPassed = idx < currentIdx;
                const slideTitle =
                  lang === "te" && slide.labelTe ? slide.labelTe : slide.label || `Slide ${idx + 1}`;
                const slideIsVideo = inferMediaType(slide.url, slide.mediaType) === "video";
                const fillPct = isPassed ? 100 : isActive ? progress : 0;

                return (
                  <button
                    key={slide.id || `${slide.url}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${idx + 1}. ${slideTitle}${slideIsVideo ? " (Video)" : ""}`}
                    onClick={() => goToSlide(idx, idx >= currentIdx ? 1 : -1)}
                    className="group relative flex-1 py-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#28B8CC]"
                  >
                    {/* Subtle hover label */}
                    <span className="pointer-events-none absolute -top-6 left-0 hidden max-w-[160px] truncate rounded-full bg-[#06181F]/70 px-2.5 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 md:inline-flex md:items-center md:gap-1">
                      {slideIsVideo && <Film className="h-2.5 w-2.5 text-[#6FE0EC]" />}
                      <span className="truncate">{slideTitle}</span>
                    </span>

                    <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/30 transition-all duration-200 group-hover:h-[4px] group-hover:bg-white/45">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#28B8CC] to-[#8AE6EE]"
                        style={{ width: `${fillPct}%` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Clean single-line caption & minimal circular controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3 text-xs sm:text-sm">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#8AE6EE] hero-sub-shadow">
                {formattedIndex} / {formattedTotal}
              </span>

              <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />

              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 hero-sub-shadow">
                {isVideoSlide ? (
                  <>
                    <Film className="h-3.5 w-3.5 text-[#6FE0EC]" />
                    <span>{lang === "te" ? "వీడియో" : "Video"}</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3.5 w-3.5 text-[#6FE0EC]" />
                    <span>{lang === "te" ? "ఫోటో" : "Photo"}</span>
                  </>
                )}
              </span>

              {activeLabel && (
                <>
                  <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/30 sm:inline-block" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`caption-${activeSlide?.id || currentIdx}-${lang}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: APPLE_EASE }}
                      className="truncate text-xs font-medium text-white hero-sub-shadow sm:text-sm"
                    >
                      {activeLabel}
                    </motion.span>
                  </AnimatePresence>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isVideoSlide && (
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted ? "Unmute slide video" : "Mute slide video"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#06181F]/35 text-white backdrop-blur-md transition-colors hover:border-[#6FE0EC]/60 hover:bg-[#0B6E87]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28B8CC]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}

              {(safeCount > 1 || isVideoSlide) && (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#06181F]/35 text-white backdrop-blur-md transition-colors hover:border-[#6FE0EC]/60 hover:bg-[#0B6E87]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28B8CC]"
                >
                  {isPaused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              )}

              {safeCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#06181F]/35 text-white backdrop-blur-md transition-colors hover:border-[#6FE0EC]/60 hover:bg-[#0B6E87]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28B8CC]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#06181F]/35 text-white backdrop-blur-md transition-colors hover:border-[#6FE0EC]/60 hover:bg-[#0B6E87]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28B8CC]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
