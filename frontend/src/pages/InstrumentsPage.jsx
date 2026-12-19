import { useQuery } from "@tanstack/react-query";
import { Compass, Loader2, Phone, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, ScaleCard } from "../components/MotionPrimitives";
import { SEO } from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useSettings } from "../context/SettingsContext";
import { apiFetch, resolveMediaUrl } from "../services/api";
import { buildTelUrl, formatPhoneDisplay } from "../utils/contact";

export function InstrumentsPage() {
  const { lang } = useLanguage();
  const { settings } = useSettings();

  const { data: equipmentRes, isLoading } = useQuery({
    queryKey: ["public-equipment"],
    queryFn: () => apiFetch("/equipment"),
  });

  const instruments = equipmentRes?.data || [];
  const primaryPhone = settings.phone || "8125376626";
  const primaryTel = buildTelUrl(primaryPhone);

  return (
    <>
      <SEO
        title={
          lang === "te"
            ? "బోర్ పాయింట్ సర్వే పరికరాలు (Instruments)"
            : "Bore Point Survey Instruments | Underground Water Detection Equipment"
        }
        description="Explore the geophysical survey instruments used in our pre-drilling bore point surveys across Telangana and Andhra Pradesh."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#28B8CC]/15 blur-3xl"
        />
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">
            <Compass className="h-3.5 w-3.5 text-[#28B8CC]" />
            {lang === "te" ? "మా సర్వే పరికరాలు" : "Survey Instruments"}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            {lang === "te"
              ? "భూగర్భ జల సర్వేలో ఉపయోగించే పరికరాలు"
              : "Instruments Used in Our Bore Point Surveys"}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#CBE0E3] sm:text-lg">
            {lang === "te"
              ? "మీ పొలం లేదా ఇంటి స్థలంలో భూగర్భ పరిస్థితులను పరిశీలించి, సరైన బోర్ పాయింట్ సూచించడానికి మేము ఈ పరికరాలను ఉపయోగిస్తాము."
              : "Our team uses dedicated field instruments alongside geological evaluation to inspect subsurface conditions before recommending borewell locations."}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="container-shell">
          {isLoading ? (
            <div className="flex items-center justify-center py-20 text-[#587179]">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {lang === "te" ? "పరికరాల వివరాలు లోడ్ అవుతున్నాయి..." : "Loading instruments..."}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {instruments.map((item, idx) => {
                const name = lang === "te" && item.nameTe ? item.nameTe : item.name;
                const purpose =
                  lang === "te"
                    ? item.simpleRoleTe || item.description
                    : item.simpleRoleEn || item.description;
                const relation =
                  lang === "te"
                    ? item.honestLimitsTe || item.honestLimits
                    : item.roleInAssessment || item.honestLimits;

                return (
                  <ScaleCard
                    key={item._id}
                    delay={idx * 0.05}
                    className="surface-card flex flex-col overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#0A2128]/[0.06] bg-[#06181F]/5">
                      <img
                        src={resolveMediaUrl(item.image || "/images/equipment-field-kit.jpg")}
                        alt={name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-xl font-semibold text-[#0A2128]">{name}</h2>
                      {item.subtitle && (
                        <p className="mt-1 text-xs font-medium text-[#0B6E87]">{item.subtitle}</p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#38535B]">
                        {item.description}
                      </p>

                      {purpose && (
                        <div className="mt-4 rounded-xl bg-[#F2F7F6] p-3.5 text-xs leading-relaxed text-[#0A2128]">
                          <strong className="font-semibold text-[#0B6E87]">
                            {lang === "te" ? "ఉపయోగం (Purpose): " : "Purpose: "}
                          </strong>
                          <span className="text-[#38535B]">{purpose}</span>
                        </div>
                      )}

                      {relation && (
                        <div className="mt-2.5 rounded-xl bg-[#E4EEEE] p-3.5 text-xs leading-relaxed text-[#38535B]">
                          <strong className="font-semibold text-[#0A2128]">
                            {lang === "te"
                              ? "సర్వే ప్రక్రియలో పాత్ర: "
                              : "Role in the Survey Process: "}
                          </strong>
                          {relation}
                        </div>
                      )}
                    </div>
                  </ScaleCard>
                );
              })}
            </div>
          )}

          <Reveal>
            <div className="glass-surface mt-12 flex items-start gap-3 p-4 text-xs leading-relaxed text-[#38535B]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6E87]" />
              <p>
                {lang === "te"
                  ? "గమనిక: సర్వే పరికరాలు భూగర్భ పరిస్థితులను అంచనా వేయడానికి సహాయపడతాయి. నీటి లభ్యత సహజ భూగర్భ నిర్మాణంపై ఆధారపడి ఉంటుంది కాబట్టి ఖచ్చితమైన నీటి హామీ ఇవ్వబడదు."
                  : "Scientific note: Surveying instruments assist in assessing subsurface indicators. Because groundwater depends on natural rock formations, no absolute guarantee of water yield is claimed."}
              </p>
            </div>
          </Reveal>

          <div className="glass-dark mt-10 flex flex-col items-start justify-between gap-6 bg-gradient-to-br from-[#06181F] to-[#0B2B36] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold">
                {lang === "te"
                  ? "బోర్ పాయింట్ సర్వే కోసం మమ్మల్ని సంప్రదించండి"
                  : "Contact Us for a Bore Point Survey"}
              </h2>
              <p className="mt-1.5 text-sm text-[#CBE0E3]">
                {lang === "te"
                  ? "మీ స్థలానికి తగిన పరికరాలతో క్షేత్రస్థాయి సర్వే కోసం ఇప్పుడే బుక్ చేయండి."
                  : "Speak with our team to confirm survey availability in your village or district."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {primaryTel && (
                <a href={primaryTel} className="btn-call text-xs">
                  <Phone className="h-4 w-4" />
                  {lang === "te" ? "కాల్ చేయండి" : "Call Now"}: {formatPhoneDisplay(primaryPhone)}
                </a>
              )}
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#06181F] transition-colors hover:bg-[#F2F7F6]"
              >
                {lang === "te" ? "సంప్రదించండి" : "Contact Us for a Bore Point Survey"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
