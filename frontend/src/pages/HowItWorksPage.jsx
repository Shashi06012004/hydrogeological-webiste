import { ArrowRight, CalendarCheck, Compass, FileCheck2, MapPin, PhoneCall, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";

const JOURNEY_STEPS = [
  {
    step: 1,
    icon: PhoneCall,
    title: "Contact the survey team",
    description:
      "Reach out via our online enquiry form, phone, or WhatsApp with your name, contact preference, and property type (agricultural, residential, commercial, or industrial).",
  },
  {
    step: 2,
    icon: MapPin,
    title: "Share property location",
    description:
      "Provide your village/town, survey area, approximate acreage or plot dimensions, and whether a drilling rig access path is available on site.",
  },
  {
    step: 3,
    icon: CalendarCheck,
    title: "Schedule the site survey",
    description:
      "Our coordination team confirms a mutually convenient field visit date and selects the appropriate geophysical surveying instruments for your property.",
  },
  {
    step: 4,
    icon: Compass,
    title: "Conduct the groundwater assessment",
    description:
      "On site, our surveyors inspect terrain boundaries and run systematic multi-station readings along survey lines using instruments such as ADMT AX500, PQWT S500, DDR1, or Pool Finder Detector.",
  },
  {
    step: 5,
    icon: FileCheck2,
    title: "Receive survey findings & recommendations",
    description:
      "We mark priority candidate borewell points directly on your site and walk you through the observed subsurface data so you can proceed with an informed drilling decision.",
  },
];

export function HowItWorksPage() {
  return (
    <>
      <SEO
        title="How Groundwater Surveying Works"
        description="Understand our 5-step groundwater survey process from initial customer enquiry and location sharing to geophysical fieldwork and borewell point marking."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white lg:py-16">
        <div className="container-shell relative z-10 max-w-4xl">
          <p className="glass-pill border-[#28B8CC]/30 bg-[#28B8CC]/10 text-[#BAEBF0]">Customer journey</p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            How Our Groundwater Survey Process Works
          </h1>
          <p className="mt-4 text-base text-[#CBE0E3] sm:text-lg">
            From initial consultation to on-site borewell point marking, every stage is structured
            for clarity, field accuracy, and transparent communication.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-shell max-w-4xl">
          <div className="relative space-y-6 before:absolute before:bottom-4 before:left-6 before:top-4 before:w-px before:bg-[#0A2128]/10 sm:before:left-7">
            {JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="relative flex gap-5 sm:gap-6">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#28B8CC]/30 bg-[#06181F] text-[#28B8CC] shadow-sm sm:h-14 sm:w-14">
                  <item.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </div>
                <div className="surface-card flex-1 p-6">
                  <span className="font-mono text-xs text-[#587179]">Step 0{item.step}</span>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#0A2128]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#38535B]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="surface-card mt-10 flex items-start gap-3 p-5 text-xs leading-relaxed text-[#38535B]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#587179]" strokeWidth={1.5} />
            <p>
              <span className="font-medium text-[#0A2128]">Scientific transparency notice:</span> Our
              surveys evaluate subsurface characteristics using geophysical instruments to identify
              favorable candidate drilling zones. Natural geological conditions vary and groundwater
              availability or yield is never guaranteed.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#0B6E87] bg-[#0B6E87] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold">Ready to begin step 1</h2>
              <p className="mt-1.5 text-sm text-[#CBE0E3]">
                Submit your property details and our team will contact you to arrange your survey.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-[#0B6E87] transition-colors hover:bg-[#F2F7F6]"
            >
              Book a survey <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
