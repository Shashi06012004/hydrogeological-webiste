import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, buildWhatsAppUrl, isConfiguredValue } from "../utils/contact";

export function MobileStickyBar() {
  const { settings } = useSettings();
  const { t } = useLanguage();

  const phone = settings.phone;
  const telHref = buildTelUrl(phone);
  const waHref = buildWhatsAppUrl(
    settings.whatsapp || phone,
    "Namaste, I need a bore point survey. Please share availability."
  );
  const hasWhatsapp = Boolean(waHref && isConfiguredValue(settings.whatsapp || phone));

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0A2128]/10 bg-white/85 px-3 py-2 shadow-[0_-8px_24px_rgba(6,19,26,0.08)] backdrop-blur-xl lg:hidden"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className={`mx-auto grid max-w-md gap-2 ${hasWhatsapp ? "grid-cols-3" : "grid-cols-2"}`}>
        {telHref && isConfiguredValue(phone) && (
          <a
            href={telHref}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#C4511D] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#A13E12]"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="truncate">{t.nav.callNow}</span>
          </a>
        )}

        {hasWhatsapp && (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="truncate">{t.nav.whatsappNow}</span>
          </a>
        )}

        <Link
          to="/contact"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#06181F] px-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0B2B36]"
        >
          <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#28B8CC]" />
          <span className="truncate">{t.nav.bookSurvey}</span>
        </Link>
      </div>
    </div>
  );
}
