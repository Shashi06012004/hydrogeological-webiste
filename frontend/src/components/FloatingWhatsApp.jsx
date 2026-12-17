import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import { buildWhatsAppUrl } from "../utils/contact";

export function FloatingWhatsApp() {
  const { settings } = useSettings();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    "Hello, I would like to book an underground water detection and groundwater survey."
  );

  const inner = (
    <>
      <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
      <span className="hidden sm:inline">WhatsApp Expert</span>
    </>
  );

  const classes =
    "fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-lg bg-[#1A7F4B] px-4 text-sm font-medium text-white shadow-elevated transition-[background-color,transform] duration-150 ease-unslop hover:-translate-y-0.5 hover:bg-[#14663C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A7F4B] focus-visible:ring-offset-2";

  if (waHref) {
    return (
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      aria-label="Book Survey Enquiry"
      className={classes}
    >
      {inner}
    </Link>
  );
}
