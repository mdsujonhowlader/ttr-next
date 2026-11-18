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
            eyebrow="01 / What we do"
            title="Everything you need to launch and grow"
            description="From custom websites to performance marketing, one senior team from first sketch to production."
          />

          <Link href="/services" className="btn-ghost w-fit shrink-0">
            All services
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        {services.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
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
          <div className="panel mt-10">
            <p className="section-subtitle">No services available yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
