import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { apiFetch, resolveMediaUrl } from "../services/api";

export function ServicesPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => apiFetch("/services"),
  });

  const services = data?.data || [];

  return (
    <>
      <SEO
        title="Groundwater Survey Services"
        description="Explore our underground water detection, borewell point selection, agricultural land survey, residential plot survey, and commercial groundwater survey services."
      />

      <section className="border-b border-[#1A2421]/[0.08] bg-[#0F5C4D] py-14 text-white lg:py-16">
        <div className="container-shell max-w-4xl">
          <p className="text-xs font-medium text-[#86C7B9]">Survey services</p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Comprehensive Groundwater &amp; Borewell Survey Services
          </h1>
          <p className="mt-4 text-base text-[#D4DDD9] sm:text-lg">
            Every survey is structured around your land type, property dimensions, and geophysical
            instrument readings to guide informed borewell drilling decisions.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-shell">
          {isLoading ? (
            <div className="flex items-center justify-center py-20 text-[#6F7B76]">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" strokeWidth={1.5} /> Loading services
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service._id}
                  className="surface-card flex flex-col overflow-hidden transition-colors duration-150 hover:border-[#1A2421]/20"
                >
                  <div className="aspect-[16/10] border-b border-[#1A2421]/[0.06] bg-[#111917]">
                    <img
                      src={
                        resolveMediaUrl(service.image) || "/images/hero-field-survey.jpg"
                      }
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-lg font-semibold text-[#1A2421]">
                      {service.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4F5B56]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-[#1A2421]/[0.08] pt-4">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6CA8] transition-colors hover:text-[#1A2421]"
                      >
                        Service details <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="text-xs font-medium text-[#0F5C4D] hover:underline"
                      >
                        Book survey
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
