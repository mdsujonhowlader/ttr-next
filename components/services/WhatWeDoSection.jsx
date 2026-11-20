import { getServices } from "@/actions/servicAction";
import SectionHeading from "@/components/site/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import ServiceCard from "./ServiceCard";

export default async function WhatWeDoSection() {
  const services = await getServices();

  return (
    <section className="section-block">
      <div className="site-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="01 / Capabilities"
            title="Everything you need to launch, scale, and lead."
            description="From custom web platforms and AI workflows to performance marketing — one senior multidisciplinary team from architecture to production."
          />

          <Link href="/services" className="btn-ghost w-fit shrink-0">
            View all services
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {services.length > 0 ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                index={index + 1}
                title={service.title}
                shortdescription={service.shortdescription}
                iconUrl={service.iconId?.url}
              />
            ))}
          </div>
        ) : (
          <div className="panel mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="label-mono">Software solutions</p>
              <p
                className="mt-2 font-sans text-base font-medium"
                style={{ color: "var(--foreground)" }}
              >
                Custom web engineering, AI systems, design &amp; growth.
              </p>
              <p className="mt-1 font-sans text-sm" style={{ color: "var(--muted-foreground)" }}>
                Reach out to discuss your roadmap and receive a tailored scope.
              </p>
            </div>
            <Link href="/contacts" className="btn-brand shrink-0">
              Discuss your project
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
