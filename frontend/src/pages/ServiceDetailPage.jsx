import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, Loader2, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { EnquiryForm } from "../components/EnquiryForm";
import { SEO } from "../components/SEO";
import { apiFetch, resolveMediaUrl } from "../services/api";

export function ServiceDetailPage() {
  const { slug } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-service", slug],
    queryFn: () => apiFetch(`/services/${slug}`),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-28 text-[#587179]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" strokeWidth={1.5} /> Loading service details
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-[#0A2128]">Service not found</h1>
        <p className="mt-2 text-sm text-[#38535B]">
          The requested service may have been moved or unpublished.
        </p>
        <Link to="/services" className="btn-primary mt-6">
          Browse all services
        </Link>
      </div>
    );
  }

  const service = data.data;

  return (
    <>
      <SEO
        title={service.seoTitle || service.title}
        description={service.seoDescription || service.shortDescription}
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#06181F] via-[#0B2B36] to-[#0F3A47] py-14 text-white">
        <div className="container-shell relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6FE0EC] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} /> Back to all services
          </Link>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-[#CBE0E3] sm:text-lg">
            {service.shortDescription}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-shell grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="surface-card overflow-hidden bg-[#06181F]">
              <img
                src={resolveMediaUrl(service.image) || "/images/hero-field-survey.jpg"}
                alt={service.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0A2128]">Service overview</h2>
              <p className="mt-3 text-base leading-relaxed text-[#38535B]">{service.description}</p>
            </div>

            {service.whatItInvolves && (
              <div className="surface-card p-6">
                <h2 className="font-display text-lg font-semibold text-[#0A2128]">
                  What the survey involves
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#38535B]">
                  {service.whatItInvolves}
                </p>
              </div>
            )}

            {service.whoNeedsIt?.length > 0 && (
              <div className="surface-card p-6">
                <div className="flex items-center gap-2 text-[#0A2128]">
                  <Users className="h-4 w-4 text-[#38535B]" strokeWidth={1.5} />
                  <h2 className="font-display text-lg font-semibold">Who needs this service</h2>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {service.whoNeedsIt.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#38535B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" strokeWidth={1.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.whyUseful && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0A2128]">Why it is useful</h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#38535B]">
                  {service.whyUseful}
                </p>
              </div>
            )}

            {service.benefits?.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0A2128]">Key advantages</h2>
                <ul className="mt-3 space-y-2.5">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#38535B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6E87]" strokeWidth={1.5} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.process?.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0A2128]">Survey process</h2>
                <div className="mt-4 space-y-3">
                  {service.process.map((step) => (
                    <div key={step.step} className="surface-card flex items-start gap-4 p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#0A2128]/10 bg-[#E4EEEE] font-mono text-xs font-medium tabular-nums text-[#0A2128]">
                        0{step.step}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#0A2128]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#38535B]">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.faqs?.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0A2128]">
                  Frequently asked questions
                </h2>
                <div className="mt-4 space-y-3">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="surface-card p-5">
                      <h3 className="font-display text-sm font-semibold text-[#0A2128]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm text-[#38535B]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <EnquiryForm defaultService={service.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
