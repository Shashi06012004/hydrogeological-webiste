import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { resolveMediaUrl } from "../services/api";
import { buildTelUrl, formatPhoneDisplay, isConfiguredValue } from "../utils/contact";
import { APPLE_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { settings } = useSettings();
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { to: "/", label: t.nav.home, type: "route" },
    { to: "/#how-it-works", label: t.nav.howItWorks, type: "hash", hash: "how-it-works" },
    { to: "/success-stories", label: t.nav.successStories, type: "route" },
    { to: "/about", label: t.nav.about, type: "route" },
    { to: "/contact", label: t.nav.contact, type: "route" },
  ];

  const primaryPhone = settings.phone || "8125376626";
  const telHref = buildTelUrl(primaryPhone);
  const displayName =
    lang === "te" && settings.businessNameTe ? settings.businessNameTe : settings.businessName;

  const handleHashNav = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById(hash);
      target?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${hash}`);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 220);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0A2128]/[0.07] bg-white/75 backdrop-blur-xl">
      <div className="container-shell flex h-16 items-center justify-between gap-3">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6E87]"
        >
          {settings.logo ? (
            <img
              src={resolveMediaUrl(settings.logo)}
              alt={displayName}
              className="h-9 w-9 shrink-0 rounded-xl border border-[#0A2128]/10 object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06181F] to-[#0B6E87] text-white shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M12 3v7m0 0-3-2.5M12 10l3-2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 14.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
                <path d="M4 19.5c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0" strokeLinecap="round" />
              </svg>
            </div>
          )}
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold leading-tight text-[#0A2128] sm:text-[15px]">
              {displayName}
            </span>
            <span className="mt-0.5 hidden truncate text-[11px] font-medium text-[#587179] sm:block">
              {settings.location}
            </span>
          </div>
        </Link>

        {/* Desktop 5-item Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) =>
            item.type === "hash" ? (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => handleHashNav(e, item.hash)}
                className={`inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium transition-all duration-200 ${
                  location.pathname === "/" && location.hash === `#${item.hash}`
                    ? "bg-[#0B6E87]/10 font-semibold text-[#0B6E87]"
                    : "text-[#38535B] hover:bg-[#0A2128]/[0.04] hover:text-[#0A2128]"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B6E87]/10 font-semibold text-[#0B6E87]"
                      : "text-[#38535B] hover:bg-[#0A2128]/[0.04] hover:text-[#0A2128]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#0A2128]/10 bg-white/80 px-3.5 text-xs font-medium text-[#0A2128] backdrop-blur-md transition-colors hover:border-[#0B6E87]/35 hover:bg-white"
            aria-label="Switch language between English and Telugu"
          >
            <Globe className="h-4 w-4 text-[#0B6E87]" strokeWidth={1.75} />
            <span>{lang === "en" ? "తెలుగు" : "English"}</span>
          </button>

          {telHref && isConfiguredValue(primaryPhone) && (
            <a href={telHref} className="btn-call h-10 min-h-[40px] px-4 text-xs sm:text-sm">
              <Phone className="h-4 w-4" strokeWidth={2} />
              <span>{t.nav.callNow}</span>
              <span className="hidden font-mono text-xs xl:inline">
                {formatPhoneDisplay(primaryPhone)}
              </span>
            </a>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[#0A2128]/15 bg-white/85 px-3 text-xs font-medium text-[#0A2128]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#0B6E87]" />
            <span>{lang === "en" ? "తెలుగు" : "EN"}</span>
          </button>

          {telHref && isConfiguredValue(primaryPhone) && (
            <a
              href={telHref}
              className="inline-flex h-9 items-center gap-1 rounded-full bg-[#C4511D] px-3 text-xs font-semibold text-white shadow-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.nav.callNow}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0A2128]/15 bg-white/85 text-[#0A2128]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Hamburger Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: APPLE_EASE }}
            className="overflow-hidden border-t border-[#0A2128]/[0.07] bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="container-shell flex flex-col gap-1 py-4" aria-label="Mobile navigation">
              {navItems.map((item) =>
                item.type === "hash" ? (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={(e) => handleHashNav(e, item.hash)}
                    className="flex min-h-[42px] items-center rounded-xl px-3.5 text-sm font-medium text-[#0A2128] hover:bg-[#F2F7F6]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[42px] items-center rounded-xl px-3.5 text-sm font-medium ${
                        isActive
                          ? "bg-[#0B6E87]/10 font-semibold text-[#0B6E87]"
                          : "text-[#0A2128] hover:bg-[#F2F7F6]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#0A2128]/[0.07] pt-3">
                {telHref && isConfiguredValue(primaryPhone) && (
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
