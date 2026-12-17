import { motion } from "framer-motion";
import { Droplets, Eye, Waves } from "lucide-react";
import { useState } from "react";

/**
 * Interactive Transparent Earth Cutaway & Subsurface Aquifer Flow Simulation.
 * Visually reveals hidden underground water channels, bright blue aquifer streams,
 * and water-table layers beneath the land — water is the hero.
 */
export function BorewellWaterAnimation({ lang = "en" }) {
    const [focusLayer, setFocusLayer] = useState("aquifer");

    const title =
        lang === "te"
            ? "భూమి లోపల దాగి ఉన్న నీటి పొరలను చూడండి"
            : "Revealing Hidden Underground Water Channels";
    const sub =
        lang === "te"
            ? "సెన్సార్లు & జియాలజీతో భూగర్భ జల ప్రవాహాన్ని స్పష్టంగా గుర్తిస్తాము"
            : "Bright blue aquifer streams & water-table mapped before you drill";

    const layers = [
        {
            id: "surface",
            label: lang === "te" ? "ఉపరితల సర్వే" : "Surface Scan",
            desc:
                lang === "te"
                    ? "భూమిపై సెన్సార్లతో లోపలి పొరలను పరీక్షించడం"
                    : "Geophysical sensors detect subsurface water signals",
        },
        {
            id: "watertable",
            label: lang === "te" ? "వాటర్ టేబుల్" : "Water-Table Zone",
            desc:
                lang === "te"
                    ? "మెత్తని రాతి పొరలో తేమ మరియు నీటి నిల్వ"
                    : "Weathered zone storing natural recharge moisture",
        },
        {
            id: "aquifer",
            label: lang === "te" ? "ప్రవహించే జల పాయ" : "Deep Aquifer Stream",
            desc:
                lang === "te"
                    ? "రాతి పగుళ్లలో ప్రవహించే బలమైన భూగర్భ నీటి ధార"
                    : "Pressurized flowing groundwater channel in fractured rock",
        },
    ];

    return (
        <div className="relative overflow-hidden rounded-[16px] border border-[#38BDF8]/40 bg-[#042420]/90 p-5 text-white shadow-elevated backdrop-blur-md">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E7CC4]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#7DEEE2] ring-1 ring-[#38BDF8]/40">
                        <Eye className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {lang === "te" ? "భూగర్భ జల దృశ్యీకరణ" : "Subsurface Aquifer Visualization"}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-white">{title}</h3>
                    <p className="mt-0.5 text-xs text-[#C2E5DF]">{sub}</p>
                </div>
            </div>

            {/* Interactive Layer Selector */}
            <div className="mt-3 flex flex-wrap gap-1.5">
                {layers.map((layer) => (
                    <button
                        key={layer.id}
                        type="button"
                        onClick={() => setFocusLayer(layer.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${focusLayer === layer.id
                            ? "bg-[#0E7CC4] text-white shadow-sm ring-1 ring-[#7DEEE2]/60"
                            : "bg-white/10 text-[#C2E5DF] hover:bg-white/20"
                            }`}
                    >
                        {layer.label}
                    </button>
                ))}
            </div>

            {/* Transparent Earth Cutaway Simulation */}
            <div className="relative mt-3 h-48 overflow-hidden rounded-xl border border-[#38BDF8]/35 bg-[#071E1B]">
                {/* Layer 1: Green Farm Surface + Soil */}
                <div
                    className={`absolute inset-x-0 top-0 h-11 border-b border-emerald-400/30 bg-gradient-to-b from-emerald-700/80 to-amber-950/75 px-3 py-1.5 transition-opacity ${focusLayer === "surface" ? "opacity-100" : "opacity-80"
                        }`}
                >
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                        {lang === "te" ? "భూమి ఉపరితలం & సెన్సార్ సర్వే" : "Surface Field & Sensor Scan"}
                    </span>
                </div>

                {/* Layer 2: Transparent Earth Cutaway — Water-Table Layer */}
                <div
                    className={`absolute inset-x-0 top-11 h-14 border-b border-[#38BDF8]/30 bg-gradient-to-b from-[#0E7CC4]/20 via-[#0E7CC4]/40 to-[#0E7CC4]/25 transition-all ${focusLayer === "watertable" ? "ring-1 ring-inset ring-[#7DEEE2]" : ""
                        }`}
                >
                    <div className="water-wave-anim absolute inset-x-0 bottom-0 h-8 bg-gradient-to-r from-[#0E7CC4]/55 via-[#19B5A6]/70 to-[#0E7CC4]/55 opacity-85" />
                    <span className="relative z-10 inline-flex items-center gap-1 px-3 py-1 text-[10px] font-bold text-[#9CF6EC]">
                        <Waves className="h-3 w-3 text-[#38BDF8]" />
                        {lang === "te" ? "వాటర్ టేబుల్ పొర" : "Water-Table Zone"}
                    </span>
                </div>

                {/* Layer 3: Deep Bright Blue Flowing Aquifer Channels */}
                <div
                    className={`absolute inset-x-0 bottom-0 top-[100px] bg-gradient-to-b from-[#062936] to-[#031622] transition-all ${focusLayer === "aquifer" ? "ring-1 ring-inset ring-[#38BDF8]" : ""
                        }`}
                >
                    {/* Glowing Horizontal Subsurface Aquifer Stream */}
                    <motion.div
                        animate={{ x: ["-15%", "15%", "-15%"] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-x-[-20%] top-4 h-7 rounded-full bg-gradient-to-r from-[#0E7CC4]/40 via-[#38BDF8]/95 to-[#19B5A6]/80 blur-[2px] shadow-[0_0_24px_rgba(56,189,248,0.85)]"
                    />

                    {/* Secondary Fracture Branch Channel */}
                    <motion.div
                        animate={{ x: ["10%", "-12%", "10%"] }}
                        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-x-[-10%] bottom-3 h-4 rounded-full bg-gradient-to-r from-[#19B5A6]/30 via-[#0E7CC4]/90 to-[#38BDF8]/70 blur-[1px]"
                    />

                    {/* Flowing Hydrological Droplet Particles inside the Aquifer */}
                    {[0, 1, 2, 3, 4].map((idx) => (
                        <motion.span
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: [0, 340], opacity: [0, 1, 1, 0] }}
                            transition={{
                                duration: 2.6,
                                repeat: Infinity,
                                delay: idx * 0.5,
                                ease: "linear",
                            }}
                            className="absolute top-6 h-2 w-5 rounded-full bg-white/85 shadow-[0_0_10px_#7DEEE2]"
                        />
                    ))}

                    <span className="relative z-10 inline-flex items-center gap-1 px-3 pt-1 text-[10px] font-bold text-[#7DEEE2]">
                        <Droplets className="h-3 w-3 text-[#38BDF8]" />
                        {lang === "te"
                            ? "ప్రకాశవంతమైన భూగర్భ జల పాయ (Aquifer)"
                            : "Bright Blue Flowing Aquifer Stream"}
                    </span>
                </div>

                {/* Vertical Precision Borewell Shaft tapping directly into the Bright Blue Aquifer */}
                <div className="absolute bottom-4 left-1/2 top-2 z-20 w-4 -translate-x-1/2 overflow-hidden rounded-b-full border border-[#7DEEE2]/80 bg-[#042420]/80 shadow-[0_0_14px_rgba(56,189,248,0.7)]">
                    <div className="water-stream-anim h-full w-full" />
                </div>

                {/* Glowing Bore Point Target Marker at Surface */}
                <motion.div
                    animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.95, 0.35, 0.95] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-1/2 top-1 z-30 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-[#7DEEE2] bg-[#38BDF8]/40"
                />
            </div>

            <p className="mt-2.5 text-xs font-medium text-[#9CF6EC]">
                {layers.find((l) => l.id === focusLayer)?.desc}
            </p>
        </div>
    );
}
