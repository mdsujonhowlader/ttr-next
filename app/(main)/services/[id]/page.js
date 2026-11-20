import { getServicesById } from "@/actions/servicAction";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import ReadingProgress from "@/components/site/ReadingProgress";
import SpotlightCard from "@/components/site/SpotlightCard";
import { sanitizeRichHtml } from "@/lib/sanitize";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = await getServicesById(id);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortdescription,
  };
}

export default async function SingleServicePage({ params }) {
  const { id } = await params;
  const service = await getServicesById(id);

  if (!service) {
    return (
      <section className="site-container flex min-h-[60vh] items-center justify-center py-24">
        <div className="panel max-w-xl text-center">
          <span className="label-mono">404 / Service</span>
          <h1 className="section-title mt-4">Service not found</h1>
          <p className="section-subtitle mx-auto">
            This service may have moved or is no longer available.
          </p>
          <Link href="/services" className="btn-ghost mt-8">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <ReadingProgress />

      <PageHero
        eyebrow="Service / Detail"
        title={service.title}
        description={service.shortdescription}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/services" className="btn-ghost">
            <ArrowLeft className="size-4" aria-hidden="true" />
            All services
          </Link>
          <Link href="/contacts" className="btn-brand">
            Discuss this service
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-8 md:grid-cols-[1fr_280px] md:items-start">
          <div className="min-w-0">
            <div
              className="overflow-hidden rounded-2xl border"
              style={{
                borderColor: "var(--border)",
                background: "var(--card)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                className="relative aspect-[16/9] overflow-hidden border-b"
                style={{ borderColor: "var(--border)", background: "var(--muted)" }}
              >
                <Image
                  src={service?.imageId?.url || "/bg-zigzag.jpg"}
                  alt={service.title}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 100vw, 780px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-10">
                <span className="label-mono">Capability overview</span>
                <div className="prose prose-sm mt-6 max-w-none sm:prose-base">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: sanitizeRichHtml(service.longDescription),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-5 md:sticky md:top-24">
            <SpotlightCard className="p-6">
              <div
                className="flex size-12 items-center justify-center rounded-xl border"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--muted)",
                }}
              >
                <Image
                  src={service?.iconId?.url || "/bg-zigzag.jpg"}
                  alt=""
                  width={26}
                  height={26}
                  className="size-6 object-contain"
                />
              </div>
              <p className="label-mono mt-5">Service summary</p>
              <p
                className="mt-2 font-sans text-lg font-semibold tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                {service.title}
              </p>
              <p
                className="mt-3 font-sans text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {service.shortdescription}
              </p>

              <ul className="mt-5 space-y-2.5 border-t pt-4 font-sans text-xs" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>
                {[
                  "Senior-led architecture",
                  "Weekly staging demos",
                  "Post-launch support included",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <span className="label-mono">Ready when you are</span>
              <p
                className="mt-3 font-sans text-base font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Let&apos;s scope this together.
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                Share your goals and we&apos;ll send back a tailored plan within 24 hours.
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Get in touch
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </SpotlightCard>
          </aside>
        </div>
      </section>

      <ContactCta
        eyebrow="Combined engagements"
        title="Need more than one capability?"
        description="We routinely combine product design, full-stack engineering, and growth into one cohesive senior squad."
      />
    </>
  );
}
