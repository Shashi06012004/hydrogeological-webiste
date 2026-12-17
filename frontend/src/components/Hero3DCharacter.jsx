import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const IDLE_TIPS = {
  en: [
    "Namaste — scientific borewell siting before you drill.",
    "On-site groundwater scanning across Telangana & AP.",
    "Hover or select an option on the left to get started.",
  ],
  te: [
    "నమస్తే — బోరు వేసే ముందు శాస్త్రీయ పాయింట్ పరిశీలన.",
    "తెలంగాణ & ఆంధ్రప్రదేశ్ అంతటా భూగర్భ జల సర్వే.",
    "ప్రారంభించడానికి ఎడమవైపు ఉన్న బటన్ పై క్లిక్ చేయండి.",
  ],
};

const CTA_PROMPTS = {
  en: {
    call: "Speak directly with Dr. S. Satheesh Kumar for guidance.",
    whatsapp: "Send your village & location pin via WhatsApp.",
    book: "Schedule your site survey using the form below.",
  },
  te: {
    call: "సలహా కోసం డా. ఎస్. సతీష్ కుమార్ గారితో నేరుగా మాట్లాడండి.",
    whatsapp: "వాట్సాప్‌లో మీ గ్రామం & లొకేషన్ పిన్ పంపండి.",
    book: "కింది ఫారమ్ ద్వారా ఫీల్డ్ సర్వే బుక్ చేసుకోండి.",
  },
};

export function Hero3DCharacter({ activeCta = "idle", pointerX, pointerY }) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const [tipIndex, setTipIndex] = useState(0);
  const [nodActive, setNodActive] = useState(false);

  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const mx = pointerX || fallbackX;
  const my = pointerY || fallbackY;

  const smoothRotateY = useSpring(
    useTransform(mx, [-1, 1], [-7, 7]),
    { stiffness: 120, damping: 20, mass: 0.6 }
  );
  const smoothRotateX = useSpring(
    useTransform(my, [-1, 1], [5, -5]),
    { stiffness: 120, damping: 20, mass: 0.6 }
  );
  const subtleShiftX = useSpring(
    useTransform(mx, [-1, 1], [-6, 6]),
    { stiffness: 110, damping: 22 }
  );

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [8, -14]);

  // Periodic subtle blink/focus cue
  const [isBlinking, setIsBlinking] = useState(false);
  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 4100);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  const handleInteract = () => {
    setTipIndex((prev) => (prev + 1) % IDLE_TIPS.en.length);
    if (!prefersReduced) {
      setNodActive(true);
      setTimeout(() => setNodActive(false), 450);
    }
  };

  const tips = lang === "te" ? IDLE_TIPS.te : IDLE_TIPS.en;
  const ctaPrompts = lang === "te" ? CTA_PROMPTS.te : CTA_PROMPTS.en;
  const activeMessage =
    activeCta !== "idle" && ctaPrompts[activeCta]
      ? ctaPrompts[activeCta]
      : tips[tipIndex % tips.length];

  return (
    <motion.div
      ref={stageRef}
      initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={prefersReduced ? undefined : { y: scrollParallaxY, perspective: 1100 }}
      className="relative flex flex-col items-center"
    >
      {/* Subtle low-opacity ambient glow behind mascot — transparent stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-4 bottom-12 rounded-full bg-[radial-gradient(circle_at_center,rgba(134,199,185,0.16)_0%,rgba(27,108,168,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                x: subtleShiftX,
                transformStyle: "preserve-3d",
              }
        }
        className="relative w-full"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: activeCta !== "idle" ? -14 : 0,
                  rotateY: activeCta !== "idle" ? -5 : 0,
                }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex w-full flex-col items-center"
        >
        <div
          onClick={handleInteract}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleInteract();
            }
          }}
          aria-label={
            lang === "te" ? "సర్వే గైడ్ సందేశం మార్చండి" : "Cycle survey guide message"
          }
          className="group relative flex h-72 w-full cursor-pointer items-end justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86C7B9]/60 sm:h-80 lg:h-[340px]"
        >
          {/* Soft grounded floor shadow synced with natural breathing & patrol */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : {
                    x: [0, -18, 0, 14, 0],
                    scaleX: [1, 0.94, 1, 0.96, 1],
                    opacity: [0.34, 0.28, 0.34, 0.3, 0.34],
                  }
            }
            transition={
              prefersReduced
                ? undefined
                : { duration: 14, repeat: Infinity, ease: "easeInOut" }
            }
            className="absolute bottom-1 h-4 w-36 rounded-full bg-black/75 blur-md"
          />

          {/* Natural Breathing, Subtle Step/Posture Patrol & Interactive Micro-Motions */}
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    x: [0, -18, 0, 14, 0],
                    y: [0, -3, 0, -2.5, 0],
                    rotateZ: nodActive ? [0, -1.8, 0.6, 0] : [0, -0.8, 0.3, 0.7, 0],
                    scaleY: [1, 1.012, 1, 1.01, 1],
                  }
            }
            transition={
              prefersReduced
                ? undefined
                : nodActive
                  ? { duration: 0.42, ease: "easeOut" }
                  : { duration: 14, repeat: Infinity, ease: "easeInOut" }
            }
            whileHover={prefersReduced ? undefined : { y: -4, scale: 1.02 }}
            className="relative h-full w-auto origin-bottom"
          >
            <img
              src="/images/hero-mascot.png"
              alt={
                lang === "te"
                  ? "భూగర్భ జల సర్వే నిపుణుడు 3D మస్కట్"
                  : "Hydrogeological groundwater survey specialist holding aquifer tablet"
              }
              className="h-full w-auto select-none object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
            />
          </motion.div>

          {/* Subtle pointer cue toward left Hero CTAs */}
          {activeCta !== "idle" && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute left-1 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0F5C4D]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>{lang === "te" ? "ఇక్కడ క్లిక్ చేయండి" : "Ready"}</span>
            </motion.div>
          )}
        </div>
        </motion.div>
      </motion.div>

      {/* Subtle translucent guidance bar */}
      <button
        type="button"
        onClick={handleInteract}
        className="relative z-10 mt-1 flex w-full items-center gap-2 rounded-xl border border-white/10 bg-[#16221F]/65 px-3.5 py-2 text-left backdrop-blur-md transition-colors hover:border-white/20"
      >
        <span className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center">
          <MessageSquare
            className={`h-3.5 w-3.5 text-[#86C7B9] transition-transform duration-150 ${
              isBlinking ? "scale-y-50" : "scale-y-100"
            }`}
          />
        </span>
        <AnimatePresence mode="wait">
          <motion.p
            key={`${lang}-${activeCta}-${tipIndex}`}
            initial={prefersReduced ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: 0.18 }}
            className="text-xs font-normal leading-snug text-[#D4DDD9]"
          >
            {activeMessage}
          </motion.p>
        </AnimatePresence>
      </button>
    </motion.div>
  );
}
