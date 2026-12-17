import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import { formatPhoneDisplay, isConfiguredValue } from "../utils/contact";

export function SEO({ title, description, structuredData, districtName = "" }) {
  const { pathname } = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    const business = settings.businessName || "Telangana & AP Bore Point Survey";
    const fullTitle = `${title} | ${business}`;
    document.title = fullTitle;

    const setMeta = (attr, key, content) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");

    const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
    const canonicalUrl = `${siteUrl}${pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const existingScript = document.getElementById("gw-structured-data");
    if (existingScript) existingScript.remove();

    const phoneText = isConfiguredValue(settings.phone)
      ? `+91 ${formatPhoneDisplay(settings.phone)}`
      : "";

    const defaultLocalBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: business,
      description,
      url: canonicalUrl,
      areaServed: districtName
        ? [districtName, "Telangana", "Andhra Pradesh"]
        : ["Telangana", "Andhra Pradesh"],
      ...(phoneText ? { telephone: phoneText } : {}),
      ...(isConfiguredValue(settings.email) ? { email: settings.email } : {}),
      address: {
        "@type": "PostalAddress",
        addressRegion: districtName || "Telangana & Andhra Pradesh",
        addressCountry: "IN",
      },
    };

    const script = document.createElement("script");
    script.id = "gw-structured-data";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData || defaultLocalBusinessSchema);
    document.head.appendChild(script);
  }, [title, description, pathname, settings, structuredData, districtName]);

  return null;
}
