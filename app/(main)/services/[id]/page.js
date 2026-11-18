import { getServicesById } from "@/actions/servicAction";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import { sanitizeRichHtml } from "@/lib/sanitize";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = await getServicesById(id);
  if (!service) return { title: "Service Not Found - The Tech Resolver" };
  return {
    title: `${service.title} - The Tech Resolver`,
    description: service.shortdescription,
  };
}

export default async function SingleServicePage({ params }) {
  const { id } = await params;
  const service = await getServicesById(id);

  if (!service) {
    return (
      <section className="site-container py-24">
        <div className="panel max-w-xl">
          <span className="label-mono">404 / Service</span>
          <h1 className="section-title mt-4">Service not found</h1>
          <p className="section-subtitle">
            This service may have moved or is no longer available.
          </p>
          <Link href="/services" className="btn-ghost mt-8">
            <ArrowLeft className="size-3.5" />
            All services
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Service / Detail"
        title={service.title}
        description={service.shortdescription}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/services" className="btn-ghost">
            <ArrowLeft className="size-3.5" />
            All services
          </Link>
          <Link href="/contacts" className="btn-brand">
            Discuss this service
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_260px]">
          <div className="min-w-0 space-y-8">
            <div className="border" style={{ borderColor: "var(--border)" }}>
              <div
                className="relative aspect-[16/9] overflow-hidden"
                style={{ background: "var(--muted)" }}
              >
                <Image
                  src={service?.imageId?.url || "/bg-zigzag.jpg"}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <span className="label-mono">Overview</span>
                <div className="prose prose-sm mt-5 max-w-none sm:prose-base">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: sanitizeRichHtml(service.longDescription),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="panel">
              <div
                className="flex size-12 items-center justify-center border"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src={service?.iconId?.url || "/bg-zigzag.jpg"}
                  alt=""
                  width={26}
                  height={26}
                  className="size-6 object-contain"
                />
              </div>
              <p className="label-mono mt-5">Service</p>
              <p
                className="mt-2 font-sans text-lg font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                {service.title}
              </p>
              <p
                className="mt-3 font-mono text-xs leading-6"
                style={{ color: "var(--muted-foreground)" }}
              >
                {service.shortdescription}
              </p>
            </div>

            <div className="panel">
              <span className="label-mono">Ready when you are</span>
              <p
                className="mt-4 font-sans text-base font-medium"
                style={{ color: "var(--foreground)" }}
              >
                Let&apos;s scope it together.
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Get in touch
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <ContactCta
        eyebrow="Other services"
        title="Need more than one thing?"
        description="We can combine design, engineering and growth into one focused engagement."
      />
    </>
  );
}
