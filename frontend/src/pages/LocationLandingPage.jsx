import { CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EnquiryForm } from "../components/EnquiryForm";
import { SEO } from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { DISTRICTS, getDistrictBySlug } from "../data/districts";
import {
    buildSurveyWhatsAppMessage,
    buildTelUrl,
    buildWhatsAppUrl,
    formatPhoneDisplay,
} from "../utils/contact";

export function LocationLandingPage() {
    const { districtSlug } = useParams();
    const { lang, t } = useLanguage();
    const { settings } = useSettings();

    const district = getDistrictBySlug(districtSlug) || DISTRICTS[0];
    const distName = lang === "te" ? district.nameTe : district.name;
    const stateName = lang === "te" ? district.stateTe : district.state;

    const primaryPhone = settings.phone || "8125376626";
    const secondaryPhone = settings.secondaryContact?.phone || "9949567557";
    const primaryTel = buildTelUrl(primaryPhone);
    const waHref = buildWhatsAppUrl(
        settings.whatsapp || primaryPhone,
        buildSurveyWhatsAppMessage({ district: district.name, landType: "Farm / House" })
    );

    const schema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Bore Point Survey in ${district.name}`,
        serviceType: "Underground Water Detection & Borewell Point Selection",
        areaServed: {
            "@type": "AdministrativeArea",
            name: `${district.name}, ${district.state}`,
        },
        provider: {
            "@type": "LocalBusiness",
            name: settings.businessName,
            telephone: `+91 ${primaryPhone}`,
        },
    };

    return (
        <>
            <SEO
                title={
                    lang === "te"
                        ? `${district.nameTe} లో బోర్ పాయింట్ సర్వే & భూగర్భ జల నిర్ధారణ`
                        : `Bore Point Survey in ${district.name} | Borewell Point Checking ${district.state}`
                }
                description={`Scientific bore point survey and underground water detection in ${district.name} (${district.mandalsHint}), ${district.state}. Call Dr. S. Satheesh Kumar (${primaryPhone}) or K. Ramesh (${secondaryPhone}).`}
                districtName={district.name}
                structuredData={schema}
            />

            <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white">
                <div className="container-shell relative z-10">
                    <div className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">
                        <MapPin className="h-3.5 w-3.5 text-[#28B8CC]" />
                        <span>
                            {distName}, {stateName}
                        </span>
                    </div>

                    <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                        {lang === "te"
                            ? `${district.nameTe} జిల్లాలో బోర్ పాయింట్ సర్వే & భూగర్భ జల పరిశీలన`
                            : `Scientific Bore Point Survey in ${district.name}`}
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBE0E3] sm:text-base">
                        {lang === "te" ? district.terrainTe : district.terrainEn}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {primaryTel && (
                            <a href={primaryTel} className="btn-call text-sm">
                                <Phone className="h-4 w-4" />
                                {t.nav.callNow}: {formatPhoneDisplay(primaryPhone)}
                            </a>
                        )}
                        {waHref && (
                            <a href={waHref} target="_blank" rel="noreferrer" className="btn-whatsapp text-sm">
                                <MessageCircle className="h-4 w-4" />
                                {t.nav.whatsappNow}
                            </a>
                        )}
                    </div>
                </div>
            </section>

            <section className="py-12">
                <div className="container-shell grid gap-8 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-5">
                        <div className="surface-card p-6">
                            <h2 className="text-xl font-semibold text-[#0A2128]">
                                {lang === "te"
                                    ? `${district.nameTe} పరిసర మండలాలలో సేవలు`
                                    : `Field Survey Coverage in ${district.name}`}
                            </h2>
                            <p className="mt-2 text-sm text-[#38535B]">
                                <strong className="font-semibold text-[#0A2128]">
                                    {lang === "te" ? "ప్రధాన మండలాలు / ప్రాంతాలు: " : "Key Mandals Covered: "}
                                </strong>
                                {district.mandalsHint}
                            </p>

                            <ul className="mt-5 space-y-2.5 text-sm text-[#38535B]">
                                {[
                                    lang === "te"
                                        ? "వ్యవసాయ పొలాలకు బోర్ పాయింట్ సర్వే"
                                        : "Farm & agricultural irrigation borewell point marking",
                                    lang === "te"
                                        ? "ఇంటి స్థలాలు మరియు కొత్త లేఅవుట్‌లకు బోర్ సర్వే"
                                        : "House plots, villas & real estate layout surveys",
                                    lang === "te"
                                        ? "ఫెయిల్ అయిన బోరు స్థలంలో రీ-చెక్ & లోతు సూచన"
                                        : "Failed borewell re-check and pre-drilling depth guidance",
                                    lang === "te"
                                        ? "అసిస్టెంట్ ప్రొఫెసర్ (జియాలజీ) శాస్త్రీయ మార్గదర్శకత్వం"
                                        : "Guidance overseen by Dr. S. Satheesh Kumar, Assistant Professor (Geology)",
                                ].map((pt) => (
                                    <li key={pt} className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="surface-card p-6">
                            <h3 className="text-sm font-semibold text-[#0B6E87]">
                                {lang === "te" ? "ఇతర జిల్లాలు చూడండి" : "Other Telangana & AP Districts"}
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {DISTRICTS.filter((d) => d.slug !== district.slug)
                                    .slice(0, 12)
                                    .map((d) => (
                                        <Link
                                            key={d.slug}
                                            to={`/locations/${d.slug}`}
                                            className="rounded-lg border border-[#0A2128]/10 bg-[#F2F7F6] px-2.5 py-1 text-xs font-medium text-[#0A2128] transition-colors hover:border-[#0B6E87] hover:bg-[#0B6E87] hover:text-white"
                                        >
                                            {lang === "te" ? d.nameTe : d.name}
                                        </Link>
                                    ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <EnquiryForm defaultDistrict={district.name} />
                    </div>
                </div>
            </section>
        </>
    );
}

