import { Droplets, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { SuccessStoriesGrid } from "../components/SuccessStoriesGrid";
import { TestimonialSlider } from "../components/TestimonialSlider";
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

            <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white">
                <div className="container-shell relative z-10">
                    <span className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">
                        <Droplets className="h-3.5 w-3.5 text-[#28B8CC]" /> {t.stories.label}
                    </span>
                    <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{t.stories.title}</h1>
                    <p className="mt-3 max-w-2xl text-sm text-[#CBE0E3] sm:text-base">{t.stories.subtitle}</p>
                </div>
            </section>

            <section className="py-12">
                <div className="container-shell space-y-10">
                    <SuccessStoriesGrid limit={30} />

                    <div>
                        <h2 className="mb-4 text-xl font-semibold text-[#0A2128]">
                            {lang === "te" ? "వినియోగదారుల అభిప్రాయాలు" : "Customer Feedback"}
                        </h2>
                        <TestimonialSlider />
                    </div>

                    <div className="glass-surface flex flex-wrap items-center justify-between gap-4 p-6">
                        <div>
                            <h2 className="text-lg font-semibold text-[#0A2128]">
                                {lang === "te"
                                    ? "మీ పొలం లేదా ఇంటి స్థలానికి సర్వే కావాలా?"
                                    : "Planning a Borewell Survey on Your Land?"}
                            </h2>
                            <p className="mt-1 text-sm text-[#38535B]">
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

