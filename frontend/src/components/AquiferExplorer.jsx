import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Compass, Droplets, Layers, ArrowRight } from "lucide-react";
import { APPLE_EASE } from "./MotionPrimitives";

const LAYERS = [
  {
    id: "surface",
    step: "01",
    icon: Compass,
    image: "/images/aquifer-hero-cutaway.jpg",
    en: {
      title: "Surface & Moisture Zones",
      tag: "Field Reconnaissance",
      caption: "Mapping natural drainage lines, slope, and soil fractures before placing any survey point.",
    },
    te: {
      title: "ఉపరితల & తేమ జోన్లు",
      tag: "క్షేత్ర పరిశీలన",
      caption: "సర్వే పాయింట్ పెట్టే ముందు సహజ నీటి ప్రవాహ దిశలు, వాలు మరియు నేల పగుళ్లను గుర్తిస్తాము.",
    },
  },
  {
    id: "network",
    step: "02",
    icon: Layers,
    image: "/images/aquifer-network-mapping.jpg",
    en: {
      title: "Fractured Rock Pathways",
      tag: "Subsurface Mapping",
      caption: "Tracing interconnected underground cracks where rainwater collects and travels beneath dry soil.",
    },
    te: {
      title: "రాతి పగుళ్ల నీటి మార్గాలు",
      tag: "భూగర్భ మ్యాపింగ్",
      caption: "నేల కింద పరస్పరం కలిసిన రాతి పగుళ్లలో వర్షపు నీరు ఎక్కడ చేరుతుందో శాస్త్రీయంగా పరిశీలిస్తాము.",
    },
  },
  {
    id: "aquifer",
    step: "03",
    icon: Droplets,
    image: "/images/aquifer-borewell-tapping.jpg",
    en: {
      title: "Marked Borewell Point",
      tag: "Pinpoint Drilling Guidance",
      caption: "Marking the strongest convergence zone on your land so drilling targets real water-bearing layers.",
    },
    te: {
      title: "సరైన బోర్ పాయింట్ గుర్తింపు",
      tag: "డ్రిల్లింగ్ మార్గదర్శనం",
      caption: "భూగర్భ జల ప్రవాహం కలిసే బలమైన ప్రదేశాన్ని గుర్తించి, లోతు సూచనలతో పాయింట్ ఇస్తాము.",
    },
  },
];

export default function AquiferExplorer({ lang = "en" }) {
  const [activeId, setActiveId] = useState("surface");
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const activeLayer = LAYERS.find((item) => item.id === activeId) || LAYERS[0];
  const activeCopy = activeLayer[lang] || activeLayer.en;

  function handlePointerMove(e) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/[0.14] bg-[#06181F] p-5 text-white shadow-[0_28px_64px_rgba(6,19,26,0.28)] sm:p-8 lg:p-10">
      {/* Subtle underwater ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#28B8CC]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#0F766E]/15 blur-3xl"
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Interactive Layer Controls */}
        <div className="lg:col-span-5">
          <div className="glass-pill border-[#28B8CC]/25 bg-[#28B8CC]/10 text-[#6FE0EC]">
            <Droplets className="h-3.5 w-3.5" />
            <span>{lang === "te" ? "భూగర్భ జల అన్వేషణ" : "Subsurface Water Discovery"}</span>
          </div>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {lang === "te"
              ? "కంటికి కనిపించని భూగర్భ జలాలను చూడండి."
              : "See what lies beneath before drilling."}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#8FAEB3]">
            {lang === "te"
              ? "ప్రతి పొరను ఎంచుకుని మా సర్వే ప్రక్రియను పరిశీలించండి."
              : "Select a subsurface layer to explore how field detection narrows down your borewell point."}
          </p>

          <div className="mt-6 space-y-2.5" role="tablist" aria-label="Subsurface layers">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const copy = layer[lang] || layer.en;
              const isSelected = layer.id === activeId;

              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  className={`group relative flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-colors duration-200 ${
                    isSelected
                      ? "border-[#28B8CC]/40 bg-white/[0.09] text-white shadow-[0_8px_24px_rgba(2,132,199,0.18)] backdrop-blur-xl"
                      : "border-white/[0.08] bg-white/[0.03] text-[#8FAEB3] hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="aquiferActiveTab"
                      transition={{ duration: 0.35, ease: APPLE_EASE }}
                      className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-[#28B8CC]"
                    />
                  )}
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-[#0B6E87] text-white"
                        : "bg-white/[0.06] text-[#6FE0EC]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#28B8CC]">
                        {layer.step} · {copy.tag}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-white">{copy.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBE0E3]">{copy.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <a
              href="#book-survey"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#28B8CC] transition-colors hover:text-[#6FE0EC]"
            >
              {lang === "te" ? "మీ స్థలానికి సర్వే బుక్ చేయండి" : "Book an on-site survey for your land"}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: Frosted Glass Interactive Cutaway Viewport */}
        <div className="lg:col-span-7" style={{ perspective: 1100 }}>
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={prefersReduced ? undefined : { rotateX, rotateY }}
            className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0B2B36] shadow-2xl will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeLayer.id}
                src={activeLayer.image}
                alt={activeCopy.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: APPLE_EASE }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06181F]/85 via-[#06181F]/15 to-transparent" />

            {/* Floating Frosted Glass Status Overlay */}
            <motion.div
              key={`${activeLayer.id}-caption`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              className="glass-dark absolute inset-x-4 bottom-4 flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#28B8CC]">
                  {activeCopy.tag}
                </p>
                <p className="mt-0.5 text-sm font-medium text-white sm:text-base">{activeCopy.title}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#28B8CC]/30 bg-[#28B8CC]/15 px-3 py-1 text-xs font-medium text-[#BAEBF0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#28B8CC]" />
                {lang === "te" ? "భూగర్భ జల చిత్రీకరణ" : "Visual Aquifer Model"}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
