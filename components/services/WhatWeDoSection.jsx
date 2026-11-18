import { getServices } from "@/actions/servicAction";
import SectionHeading from "@/components/site/SectionHeading";
import ServiceCard from "./ServiceCard";

export default async function WhatWeDoSection() {
  const services = await getServices();

  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="01 / What we do"
          title="Everything you need to launch and grow"
          description="From custom websites to performance marketing, one senior team from first sketch to production."
        />

        <div className="mt-10 border-t" style={{ borderColor: "var(--border)" }}>
          {services.length > 0 ? (
            services.map((service, index) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                index={index + 1}
                title={service.title}
                shortdescription={service.shortdescription}
                iconUrl={service.iconId?.url}
              />
            ))
          ) : (
            <p className="section-subtitle py-8">No services available yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
