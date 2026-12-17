import { Globe, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { resolveMediaUrl } from "../services/api";
import { buildTelUrl, formatPhoneDisplay, isConfiguredValue } from "../utils/contact";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { settings } = useSettings();
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { to: "/", label: t.nav.home },
    { to: "/services", label: t.nav.services },
    { to: "/success-stories", label: t.nav.successStories },
    { to: "/about", label: t.nav.about },
    { to: "/how-it-works", label: t.nav.howItWorks },
    { to: "/contact", label: t.nav.contact },
  ];

  const primaryPhone = settings.phone || "8125376626";
  const telHref = buildTelUrl(primaryPhone);
  const displayName = lang === "te" && settings.businessNameTe ? settings.businessNameTe : settings.businessName;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1A2421]/[0.08] bg-white/95 backdrop-blur-md">
      <div className="container-shell flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C4D]"
        >
          {settings.logo ? (
            <img
              src={resolveMediaUrl(settings.logo)}
              alt={displayName}
              className="h-9 w-9 shrink-0 rounded-lg border border-[#1A2421]/10 object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F5C4D] text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M12 3v7m0 0-3-2.5M12 10l3-2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 14.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
                <path d="M4 19.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
              </svg>
            </div>
          )}
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold leading-tight text-[#1A2421] sm:text-[15px]">
              {displayName}
            </span>
            <span className="mt-0.5 hidden truncate text-[11px] font-medium text-[#4F5B56] sm:block">
              {settings.location}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `inline-flex h-9 items-center rounded-lg px-2.5 text-[13px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[#F0EEE8] text-[#0F5C4D] font-semibold"
                    : "text-[#4F5B56] hover:bg-[#F7F6F2] hover:text-[#1A2421]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1A2421]/15 bg-[#F7F6F2] px-3 text-xs font-medium text-[#1A2421] transition-colors hover:border-[#1A2421]/30 hover:bg-[#F0EEE8]"
            aria-label="Switch language between English and Telugu"
          >
            <Globe className="h-4 w-4 text-[#1B6CA8]" strokeWidth={1.75} />
            <span>{lang === "en" ? "తెలుగు" : "English"}</span>
          </button>

          {telHref && isConfiguredValue(primaryPhone) && (
            <a
              href={telHref}
              className="btn-call h-10 min-h-[40px] px-4 text-xs sm:text-sm"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              <span>{t.nav.callNow}</span>
              <span className="hidden font-mono text-xs xl:inline">
                {formatPhoneDisplay(primaryPhone)}
              </span>
            </a>
          )}

          <Link to="/contact" className="btn-primary h-10 min-h-[40px] px-4 text-xs sm:text-sm xl:hidden">
            {t.nav.bookSurvey}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#1A2421]/15 bg-[#F7F6F2] px-2.5 text-xs font-medium text-[#1A2421]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#1B6CA8]" />
            <span>{lang === "en" ? "తెలుగు" : "EN"}</span>
          </button>

          {telHref && (
            <a
              href={telHref}
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#C85A17] px-2.5 text-xs font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.callNow}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1A2421]/15 bg-white text-[#1A2421]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1A2421]/[0.08] bg-white lg:hidden">
          <nav className="container-shell flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[42px] items-center rounded-lg px-3.5 text-sm font-medium ${
                    isActive
                      ? "bg-[#F0EEE8] text-[#0F5C4D] font-semibold"
                      : "text-[#1A2421] hover:bg-[#F7F6F2]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#1A2421]/[0.08] pt-3">
              {telHref && (
                <a
                  href={telHref}
                  onClick={() => setMobileOpen(false)}
                  className="btn-call justify-center text-xs"
                >
                  <Phone className="h-4 w-4" />
                  {t.nav.callNow}
                </a>
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary justify-center text-xs"
              >
                {t.nav.bookSurvey}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
