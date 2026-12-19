import { Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, formatPhoneDisplay, isConfiguredValue } from "../utils/contact";

export function FloatingWhatsApp() {
  const { settings } = useSettings();
  const { lang } = useLanguage();

  const phone = settings.phone;
  const telHref = buildTelUrl(phone);

  if (!telHref || !isConfiguredValue(phone)) {
    return null;
  }

  return (
    <a
      href={telHref}
      aria-label={lang === "te" ? `ఇప్పుడే కాల్ చేయండి ${formatPhoneDisplay(phone)}` : `Call Now ${formatPhoneDisplay(phone)}`}
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-white/20 bg-[#06181F]/85 px-4 py-2.5 text-xs font-semibold text-white shadow-glass-dark backdrop-blur-xl transition-all duration-200 ease-apple hover:-translate-y-0.5 hover:border-[#28B8CC]/40 hover:bg-[#0B2B36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E87] focus-visible:ring-offset-2 lg:inline-flex"
    >
      <Phone className="h-4 w-4 text-[#28B8CC]" strokeWidth={2} />
      <span>{lang === "te" ? "కాల్ చేయండి" : "Call Now"}</span>
      <span className="font-mono text-[11px] text-[#BAEBF0]">
        {formatPhoneDisplay(phone)}
      </span>
    </a>
  );
}
