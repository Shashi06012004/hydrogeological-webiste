import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/contact";

export function MobileStickyBar() {
    const { settings } = useSettings();
    const { t } = useLanguage();

    const telHref = buildTelUrl(settings.phone || "8125376626");
    const waHref = buildWhatsAppUrl(
        settings.whatsapp || settings.phone || "8125376626",
        "Namaste, I need bore point survey. Please share visit details."
    );

    return (
        <div
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1A2421]/10 bg-white/95 px-2 py-2 shadow-[0_-4px_16px_rgba(26,36,33,0.08)] backdrop-blur-md lg:hidden"
            role="region"
            aria-label="Quick Contact Actions"
        >
            <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
                <a
                    href={telHref || "tel:8125376626"}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#C85A17] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#A84A10]"
                >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.nav.callNow}</span>
                </a>

                <a
                    href={waHref || "https://wa.me/918125376626"}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#1A7F4B] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#14663C]"
                >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.nav.whatsappNow}</span>
                </a>

                <Link
                    to="/contact"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#0F5C4D] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0B473B]"
                >
                    <CalendarCheck2 className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.nav.bookSurvey}</span>
                </Link>
            </div>
        </div>
    );
}

