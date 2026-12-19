import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { EnquiryForm } from "../components/EnquiryForm";
import { SEO } from "../components/SEO";
import { useSettings } from "../context/SettingsContext";
import { buildTelUrl, buildWhatsAppUrl, isConfiguredValue } from "../utils/contact";

export function ContactPage() {
  const { settings } = useSettings();
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get("service") || "";

  const telHref = buildTelUrl(settings.phone);
  const waHref = buildWhatsAppUrl(settings.whatsapp);
  const hasMapUrl =
    isConfiguredValue(settings.mapUrl) &&
    (settings.mapUrl.startsWith("http://") || settings.mapUrl.startsWith("https://"));

  return (
    <>
      <SEO
        title="Contact & Book a Groundwater Survey"
        description={`Contact ${settings.businessName} to book an underground water detection or borewell point selection survey.`}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#28B8CC]/15 blur-3xl"
        />
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">Contact &amp; booking</p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Schedule Your Bore Point Survey
          </h1>
          <p className="mt-4 text-base text-[#CBE0E3] sm:text-lg">
            Reach out via the booking form, phone, or WhatsApp to confirm survey availability for
            your land in Telangana or Andhra Pradesh.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-shell grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card space-y-5 p-6">
              <h2 className="font-display text-lg font-semibold text-[#0A2128]">
                Direct business details
              </h2>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0A2128]/[0.08] bg-[#F2F7F6] text-[#38535B]">
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#587179]">Phone</p>
                  {telHref ? (
                    <a
                      href={telHref}
                      className="font-mono text-sm font-medium tabular-nums text-[#0A2128] hover:text-[#0B6E87]"
                    >
                      {settings.phone}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#0A2128]">{settings.phone}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0A2128]/[0.08] bg-[#F2F7F6] text-[#0F766E]">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#587179]">WhatsApp</p>
                  <p className="text-sm font-medium text-[#0A2128]">{settings.whatsapp}</p>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline"
                    >
                      Open WhatsApp chat <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0A2128]/[0.08] bg-[#F2F7F6] text-[#38535B]">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#587179]">Email</p>
                  {isConfiguredValue(settings.email) ? (
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm font-medium text-[#0A2128] hover:text-[#0B6E87]"
                    >
                      {settings.email}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#0A2128]">{settings.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0A2128]/[0.08] bg-[#F2F7F6] text-[#38535B]">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#587179]">Business address</p>
                  <p className="text-sm leading-relaxed text-[#38535B]">{settings.address}</p>
                </div>
              </div>
            </div>

            <div className="surface-card p-6">
              <h3 className="font-display text-base font-semibold text-[#0A2128]">Service areas</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {settings.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-[#0A2128]/[0.08] bg-[#F2F7F6] px-3 py-1.5 text-xs font-medium text-[#0A2128]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {hasMapUrl && (
              <div className="surface-card overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#0A2128]/[0.06] px-6 py-4">
                  <h3 className="font-display text-base font-semibold text-[#0A2128]">
                    Google Maps location
                  </h3>
                  <a
                    href={settings.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0B6E87] hover:underline"
                  >
                    Open map <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
                {settings.mapUrl.includes("google.com/maps/embed") ? (
                  <iframe
                    title="Business location map"
                    src={settings.mapUrl}
                    className="h-60 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-6 text-xs text-[#587179]">
                    <a
                      href={settings.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary w-full justify-center"
                    >
                      View location on Google Maps{" "}
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm defaultService={defaultService} />
          </div>
        </div>
      </section>
    </>
  );
}
