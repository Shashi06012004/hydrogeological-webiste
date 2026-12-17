import { ArrowRight, Compass, Cpu, Eye, ShieldCheck, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { useSettings } from "../context/SettingsContext";

export function AboutPage() {
  const { settings } = useSettings();

  const sections = [
    {
      icon: Target,
      title: "Our mission",
      body: "To help farmers, homeowners, builders, and institutions make informed borewell drilling decisions through disciplined, equipment-based groundwater surveying and honest field communication.",
    },
    {
      icon: Eye,
      title: "Our vision",
      body: "To set a dependable standard in pre-drilling hydrogeological and geophysical site assessment where every borewell decision is guided by measurable field data rather than guesswork.",
    },
    {
      icon: Compass,
      title: "Surveying approach",
      body: "We combine surface terrain observation, property boundary and rig-clearance checks, and systematic multi-station geophysical readings across accessible lines before recommending candidate drilling points.",
    },
    {
      icon: Cpu,
      title: "Technology & equipment",
      body: "Our fieldwork integrates modern underground water detection and resistivity instruments—including ADMT AX500, PQWT S500, DDR1, and Pool Finder Detector—selected according to site conditions.",
    },
    {
      icon: ShieldCheck,
      title: "Professional commitment",
      body: "We uphold strict scientific integrity. Groundwater occurrence depends on natural geological formations; therefore, we present actual field observations transparently and never make unrealistic guarantees.",
    },
    {
      icon: Users,
      title: "Customer-focused approach",
      body: "From small residential plots to multi-acre agricultural and industrial properties, we walk property owners and drilling contractors through our on-site markings and recommendations in clear, practical terms.",
    },
  ];

  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${settings.businessName}, our scientific groundwater surveying approach, geophysical equipment, and commitment to transparent borewell point selection.`}
      />

      <section className="border-b border-[#1A2421]/[0.08] bg-[#0F5C4D] py-16 text-white lg:py-20">
        <div className="container-shell max-w-4xl">
          <p className="text-xs font-medium text-[#86C7B9]">Company profile</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Scientific Groundwater Assessment &amp; Informed Borewell Siting
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#D4DDD9] sm:text-lg">
            {settings.businessName} provides equipment-assisted underground water detection,
            groundwater surveys, and borewell point selection services across{" "}
            {settings.serviceAreas.join(", ")}.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-shell">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold text-[#1A2421] sm:text-3xl">
                Company overview
              </h2>
              <p className="text-base leading-relaxed text-[#4F5B56]">
                Planning a borewell involves substantial drilling and casing investment. Selecting a
                drilling spot without studying subsurface variations exposes landowners and builders
                to avoidable uncertainty.
              </p>
              <p className="text-base leading-relaxed text-[#4F5B56]">
                Our team performs structured on-site geophysical surveys to map subsurface
                anomalies, evaluate candidate zones, and mark practical drilling points suited to
                your property layout and rig accessibility.
              </p>
              <div className="rounded-xl border border-[#1A2421]/[0.08] bg-white p-4 text-sm text-[#1A2421]">
                <span className="font-medium">Service location:</span> {settings.location} &bull;{" "}
                <span className="font-medium">Coverage:</span> {settings.serviceAreas.join(", ")}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card overflow-hidden">
                <img
                  src="/images/about-team-fieldwork.jpg"
                  alt="Survey engineering team reviewing property boundaries and terrain"
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="border-t border-[#1A2421]/[0.06] px-4 py-3 text-xs text-[#6F7B76]">
                  Field inspection and topographic boundary review prior to geophysical testing.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((item) => (
              <div key={item.title} className="surface-card p-6">
                <item.icon className="h-[18px] w-[18px] text-[#0F5C4D]" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-lg font-semibold text-[#1A2421]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5B56]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col justify-between gap-6 rounded-xl border border-[#0F5C4D] bg-[#0F5C4D] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold">
                Ready to schedule an on-site groundwater survey
              </h2>
              <p className="mt-2 text-sm text-[#D4DDD9]">
                Contact our survey coordination team with your property location and land type.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-[#0F5C4D] transition-colors hover:bg-[#F7F6F2]"
            >
              Book a survey <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
