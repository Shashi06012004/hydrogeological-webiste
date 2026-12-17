import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";

export function LegalPage({ mode = "privacy" }) {
    const { lang } = useLanguage();
    const { settings } = useSettings();
    const isPrivacy = mode === "privacy";

    const title = isPrivacy
        ? lang === "te"
            ? "గోప్యతా విధానం (Privacy Policy)"
            : "Privacy Policy"
        : lang === "te"
            ? "నియమాలు & షరతులు (Terms & Conditions)"
            : "Terms & Conditions";

    return (
        <>
            <SEO
                title={title}
                description={`${title} for ${settings.businessName} covering Telangana and Andhra Pradesh bore point survey bookings.`}
            />

            <section className="border-b border-[#1A2421]/[0.08] bg-[#0F5C4D] py-12 text-white">
                <div className="container-shell">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#86C7B9]">
                        <ShieldCheck className="h-4 w-4" /> Telangana &amp; Andhra Pradesh
                    </div>
                    <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
                </div>
            </section>

            <section className="py-12">
                <div className="container-shell max-w-4xl">
                    <div className="surface-card space-y-5 p-6 text-sm leading-relaxed text-[#4F5B56] sm:p-8">
                        {isPrivacy ? (
                            lang === "te" ? (
                                <>
                                    <p>
                                        మీరు సర్వే బుకింగ్ ఫారమ్ ద్వారా అందించే పేరు, ఫోన్ నంబర్, గ్రామం, మండలం, జిల్లా మరియు
                                        భూమి వివరాలను కేవలం బోర్ పాయింట్ సర్వే కోఆర్డినేషన్ మరియు మీతో మాట్లాడేందుకు మాత్రమే
                                        ఉపయోగిస్తాము.
                                    </p>
                                    <p>
                                        మీ వ్యక్తిగత ఫోన్ నంబర్లను లేదా స్థల వివరాలను మూడవ వ్యక్తులకు విక్రయించము. రైతు లేదా
                                        యజమాని స్పష్టమైన అనుమతి లేకుండా ఏ ఫోటోలు లేదా పేర్లు వెబ్‌సైట్‌లో ప్రచురించబడవు.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <p>
                                        Information submitted through our bore point survey booking form (name, phone
                                        number, village, mandal, district, land type, and location pin) is used strictly to
                                        coordinate site visits, provide geological guidance, and answer your survey enquiry.
                                    </p>
                                    <p>
                                        We never sell customer contact numbers to third-party advertisers. Customer names,
                                        land photos, or borewell water videos are published only when explicit owner consent
                                        is granted.
                                    </p>
                                </>
                            )
                        ) : lang === "te" ? (
                            <>
                                <p>
                                    <strong>శాస్త్రీయ అంచనా విధానం:</strong> భూగర్భ జల లభ్యత పూర్తిగా ప్రకృతి మరియు రాతి
                                    పొరల నిర్మాణంపై ఆధారపడి ఉంటుంది. ఈ సర్వే ఉత్తమ బోర్ పాయింట్‌ను గుర్తించే శాస్త్రీయ
                                    పరిశీలన మాత్రమే; నీటి లభ్యతకు 100% హామీ కాదు.
                                </p>
                                <p>
                                    <strong>రుసుము & రీ-షెడ్యూల్:</strong> స్థల సందర్శన మరియు సర్వే పూర్తయిన తర్వాత ఛార్జీలు
                                    చెల్లించాల్సి ఉంటుంది. వర్షం లేదా డ్రిల్లింగ్ వాహన సమయం మారినప్పుడు ముందస్తు కాల్ ద్వారా
                                    ఉచితంగా సర్వే తేదీని మార్చుకోవచ్చు.
                                </p>
                            </>
                        ) : (
                            <>
                                <p>
                                    <strong>Scientific Assessment Notice:</strong> {settings.scientificDisclaimer}
                                </p>
                                <p>
                                    <strong>Booking &amp; Rescheduling:</strong> Survey charges and applicable travel
                                    allowance are communicated clearly prior to team dispatch. Visits affected by heavy
                                    rain or rig availability can be rescheduled with prior notice.
                                </p>
                            </>
                        )}

                        <div className="pt-2">
                            <Link to="/contact" className="btn-primary text-xs">
                                {lang === "te" ? "సంప్రదించండి / బుక్ చేయండి" : "Contact / Book Survey"}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

