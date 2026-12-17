import { Droplets, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { SuccessStoriesGrid } from "../components/SuccessStoriesGrid";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, buildWhatsAppUrl, formatPhoneDisplay } from "../utils/contact";

export function SuccessStoriesPage() {
    const { lang, t } = useLanguage();
    const { settings } = useSettings();
    const telHref = buildTelUrl(settings.phone || "8125376626");
    const waHref = buildWhatsAppUrl(settings.whatsapp || settings.phone || "8125376626");

    return (
        <>
            <SEO
                title={
                    lang === "te"
                        ? "బోరు విజయ గాథలు & వీడియోలు"
                        : "Bore Water Success Stories & Field Outcomes"
                }
                description="Verified borewell water detection field outcomes, village/district survey records, and water flow videos across Telangana and Andhra Pradesh."
            />

            <section className="border-b border-[#1A2421]/[0.08] bg-[#0F5C4D] py-14 text-white">
                <div className="container-shell">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86C7B9]">
                        <Droplets className="h-4 w-4" /> {t.stories.label}
                    </span>
                    <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.stories.title}</h1>
                    <p className="mt-3 max-w-2xl text-sm text-[#D4DDD9] sm:text-base">{t.stories.subtitle}</p>
                </div>
            </section>

            <section className="py-12">
                <div className="container-shell space-y-10">
                    <SuccessStoriesGrid limit={30} />

                    <div className="surface-card flex flex-wrap items-center justify-between gap-4 p-6">
                        <div>
                            <h2 className="text-lg font-semibold text-[#1A2421]">
                                {lang === "te"
                                    ? "మీ పొలం లేదా ఇంటి స్థలానికి సర్వే కావాలా?"
                                    : "Planning a Borewell Survey on Your Land?"}
                            </h2>
                            <p className="mt-1 text-sm text-[#4F5B56]">
                                {lang === "te"
                                    ? "డ్రిల్లింగ్ ప్రారంభించే ముందు శాస్త్రీయంగా పాయింట్ పరిశీలించుకోండి."
                                    : "Speak with Dr. S. Satheesh Kumar or K. Ramesh before calling your drilling rig."}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {telHref && (
                                <a href={telHref} className="btn-call text-xs">
                                    <Phone className="h-4 w-4" /> {t.nav.callNow}:{" "}
                                    {formatPhoneDisplay(settings.phone || "8125376626")}
                                </a>
                            )}
                            {waHref && (
                                <a href={waHref} target="_blank" rel="noreferrer" className="btn-whatsapp text-xs">
                                    <MessageCircle className="h-4 w-4" /> {t.nav.whatsappNow}
                                </a>
                            )}
                            <Link to="/contact" className="btn-primary text-xs">
                                {t.nav.bookSurvey}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

