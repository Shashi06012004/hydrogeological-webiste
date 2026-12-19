import { Clock, Mail, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  isConfiguredValue,
} from "../utils/contact";

export function Footer() {
  const { settings } = useSettings();
  const { lang, t } = useLanguage();

  const primaryName = settings.primaryAdvisor?.name || "Dr. S. Satheesh Kumar";
  const primaryRole =
    lang === "te" && settings.primaryAdvisor?.titleTe
      ? settings.primaryAdvisor.titleTe
      : settings.primaryAdvisor?.title || "Assistant Professor (Geology)";
  const primaryPhone = settings.phone || "8125376626";
  const primaryTel = buildTelUrl(primaryPhone);
  const primaryWa = buildWhatsAppUrl(settings.whatsapp || primaryPhone);

  const secondaryName = settings.secondaryContact?.name || "K. Ramesh";
  const secondaryPhone = settings.secondaryContact?.phone || "9949567557";
  const secondaryTel = buildTelUrl(secondaryPhone);
  const secondaryWa = buildWhatsAppUrl(settings.secondaryContact?.whatsapp || secondaryPhone);

  const displayBusiness =
    lang === "te" && settings.businessNameTe ? settings.businessNameTe : settings.businessName;

  const disclaimerText =
    lang === "te"
      ? settings.scientificDisclaimerTe ||
        "భూగర్భ జల లభ్యత సహజ భూగర్భ పరిస్థితులపై ఆధారపడి ఉంటుంది. ఈ సర్వే ఉత్తమ బోర్ పాయింట్‌ను గుర్తించే శాస్త్రీయ పరిశీలన మాత్రమే; నీటి లభ్యతకు పూర్తి హామీ కాదు."
      : settings.scientificDisclaimer ||
        "Groundwater availability depends on natural geology. Survey is a scientific assessment to identify the best possible bore point and is not an absolute guarantee of water yield.";

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#06181F] text-[#CBE0E3]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0B6E87]/10 blur-3xl"
      />
      <div className="container-shell relative z-10 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B6E87] to-[#0F766E] text-white shadow-sm">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M12 3v7m0 0-3-2.5M12 10l3-2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 14.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
                  <path d="M4 19.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-base font-semibold text-white">{displayBusiness}</p>
                <p className="text-xs text-[#6FE0EC]">{settings.location}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#8FAEB3]">
              {lang === "te" ? settings.taglineTe || t.hero.subtitle : settings.footerDescription}
            </p>
            <div className="glass-pill border-white/15 bg-white/[0.05] text-[#CBE0E3]">
              <Clock className="h-3.5 w-3.5 text-[#28B8CC]" />
              <span>{settings.businessHours || "Monday – Sunday: 9:00 AM – 7:00 PM"}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#28B8CC]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="transition-colors hover:text-white">
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="transition-colors hover:text-white">
                  {t.nav.successStories}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/instruments" className="transition-colors hover:text-white">
                  {t.nav.instruments}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-white">
                  {lang === "te" ? "గ్యాలరీ" : "Gallery"}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#28B8CC]">
              {t.footer.areasTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#CBE0E3]">
              {lang === "te"
                ? "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ అంతటా గ్రామ & పట్టణ ప్రాంతాలకు సర్వే సేవలు (అందుబాటును బట్టి)."
                : "Serving farmers, residential plots, and agricultural properties across Telangana & Andhra Pradesh (subject to availability)."}
            </p>
            {settings.serviceAreas?.length > 0 && (
              <p className="mt-3 text-xs leading-relaxed text-[#8FAEB3]">
                {settings.serviceAreas.slice(0, 10).join(" • ")}
              </p>
            )}
            {isConfiguredValue(settings.address) && (
              <p className="mt-3 text-xs leading-relaxed text-[#8FAEB3]">{settings.address}</p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#28B8CC]">
              {t.footer.contactsTitle}
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="glass-dark border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-semibold text-white">{primaryName}</p>
                <p className="text-xs text-[#8FAEB3]">{primaryRole}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {primaryTel && isConfiguredValue(primaryPhone) && (
                    <a
                      href={primaryTel}
                      className="inline-flex items-center gap-1 rounded-full bg-[#C4511D] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#A13E12]"
                    >
                      <Phone className="h-3 w-3" /> {formatPhoneDisplay(primaryPhone)}
                    </a>
                  )}
                  {primaryWa && isConfiguredValue(settings.whatsapp || primaryPhone) && (
                    <a
                      href={primaryWa}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-3 w-3" /> WhatsApp
                    </a>
                  )}
                </div>
              </div>

              {secondaryName && isConfiguredValue(secondaryPhone) && (
                <div className="glass-dark border-white/10 bg-white/[0.04] p-3.5">
                  <p className="font-semibold text-white">{secondaryName}</p>
                  <p className="text-xs text-[#8FAEB3]">
                    {lang === "te"
                      ? settings.secondaryContact?.roleTe || "ఫీల్డ్ సర్వే కోఆర్డినేటర్"
                      : settings.secondaryContact?.role || "Field Survey Coordinator"}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {secondaryTel && (
                      <a
                        href={secondaryTel}
                        className="inline-flex items-center gap-1 rounded-full bg-[#C4511D] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#A13E12]"
                      >
                        <Phone className="h-3 w-3" /> {formatPhoneDisplay(secondaryPhone)}
                      </a>
                    )}
                    {secondaryWa && (
                      <a
                        href={secondaryWa}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
                      >
                        <MessageCircle className="h-3 w-3" /> WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}

              {isConfiguredValue(settings.email) && (
                <div className="flex items-center gap-2 text-xs text-[#8FAEB3]">
                  <Mail className="h-4 w-4 text-[#28B8CC]" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white">
                    {settings.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-[#CBE0E3] backdrop-blur-md">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#28B8CC]" />
          <p>
            <strong className="font-semibold text-white">{t.footer.disclaimerHeading} </strong>
            {disclaimerText}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8FAEB3] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {displayBusiness}. Telangana &amp; Andhra Pradesh.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {settings.socialLinks?.facebook && (
              <a href={settings.socialLinks.facebook} target="_blank" rel="noreferrer" className="hover:text-white">
                Facebook
              </a>
            )}
            {settings.socialLinks?.instagram && (
              <a href={settings.socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            )}
            {settings.socialLinks?.youtube && (
              <a href={settings.socialLinks.youtube} target="_blank" rel="noreferrer" className="hover:text-white">
                YouTube
              </a>
            )}
            <Link to="/privacy-policy" className="hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-white">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
