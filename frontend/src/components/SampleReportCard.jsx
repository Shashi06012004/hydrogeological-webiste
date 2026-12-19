import { Calendar, CheckCircle2, Droplets, FileText, IndianRupee, MapPin, ShieldAlert } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function SampleReportCard() {
    const { lang, t } = useLanguage();

    const items = [
        { icon: MapPin, label: t.sampleReport.pointLabel, value: t.sampleReport.pointValue },
        { icon: FileText, label: t.sampleReport.depthLabel, value: t.sampleReport.depthValue },
        { icon: Droplets, label: t.sampleReport.yieldLabel, value: t.sampleReport.yieldValue },
        { icon: Calendar, label: t.sampleReport.seasonLabel, value: t.sampleReport.seasonValue },
        { icon: IndianRupee, label: t.sampleReport.costLabel, value: t.sampleReport.costValue },
    ];

    return (
        <div className="surface-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B6E87] px-6 py-4 text-white">
                <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#6FE0EC]" />
                    <span className="text-sm font-semibold">{t.sampleReport.badge}</span>
                </div>
                <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white">
                    {lang === "te" ? "నమూనా ఫార్మాట్" : "Illustrative Template"}
                </span>
            </div>

            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl border border-[#0A2128]/[0.08] bg-[#F2F7F6] p-5 lg:col-span-5">
                    <div>
                        <p className="text-xs font-medium text-[#0B6E87]">
                            {lang === "te" ? "నమూనా పాయింట్ మార్కింగ్" : "Sample Point Marking Layout"}
                        </p>
                        <div className="relative mt-4 flex h-44 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#0A2128]/10 bg-white p-4">
                            <div className="flex items-center gap-8">
                                <div className="flex flex-col items-center">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B6E87] text-sm font-semibold text-white ring-4 ring-[#0B6E87]/15">
                                        P1
                                    </span>
                                    <span className="mt-1.5 rounded bg-[#E4EEEE] px-2 py-0.5 text-[11px] font-medium text-[#0A2128]">
                                        {lang === "te" ? "ప్రధాన పాయింట్" : "Primary Point"}
                                    </span>
                                </div>

                                <div className="h-0.5 w-12 border-t-2 border-dashed border-[#0B6E87]/40" />

                                <div className="flex flex-col items-center">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B6E87] text-xs font-semibold text-white">
                                        P2
                                    </span>
                                    <span className="mt-1.5 rounded bg-[#E4EEEE] px-2 py-0.5 text-[11px] font-medium text-[#38535B]">
                                        {lang === "te" ? "ప్రత్యామ్నాయం" : "Backup Point"}
                                    </span>
                                </div>
                            </div>
                            <p className="mt-4 text-center text-[11px] text-[#38535B]">
                                {lang === "te"
                                    ? "రిగ్ వాహనం వచ్చే మార్గం & కరెంట్ లైన్ దూరం చూసుకొని మార్క్ చేస్తాము"
                                    : "Marked keeping drilling lorry access & power-line safety clear"}
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-[#587179]">
                        {lang === "te"
                            ? "గమనిక: ఇది కేవలం నమూనా చిత్రం మాత్రమే."
                            : "Sample illustration only — actual point markings depend on your site scan."}
                    </p>
                </div>

                <div className="space-y-3 lg:col-span-7">
                    {items.map((row) => (
                        <div
                            key={row.label}
                            className="flex items-start gap-3 rounded-lg border border-[#0A2128]/[0.08] bg-[#F2F7F6] p-3.5"
                        >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0B6E87] border border-[#0A2128]/[0.06]">
                                <row.icon className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-[#38535B]">
                                    {row.label}
                                </p>
                                <p className="mt-0.5 text-sm font-medium text-[#0A2128]">{row.value}</p>
                            </div>
                        </div>
                    ))}

                    <div className="flex items-start gap-2.5 rounded-lg border border-[#C88A2E]/30 bg-[#FAF6EE] p-3.5 text-xs text-[#6E4D16]">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A2E]" />
                        <p>{t.sampleReport.sampleWarning}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
