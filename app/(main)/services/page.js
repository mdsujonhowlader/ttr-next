import { getServices } from "@/actions/servicAction";
import ServiceCard from "@/components/services/ServiceCard";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import StatStrip from "@/components/site/StatStrip";
import { ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Services",
  description:
    "Custom web engineering, AI workflows, UI/UX design systems, mobile applications, and performance growth from one senior team.",
};

const process = [
  ["01", "Discover", "We map the problem, users, and technical constraints into a clear plan."],
  ["02", "Design", "We turn product strategy into interactive prototypes and scalable UI systems."],
  ["03", "Build", "We ship clean, tested software in weekly reviewable staging releases."],
  ["04", "Scale", "We optimize Core Web Vitals, instrument telemetry, and support growth."],
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        eyebrow="01 / Services"
        title={
          <>
            What we engineer,
            <br />
            <span className="banded-text">end to end.</span>
          </>
        }
        description="Strategy, product design, full-stack engineering, and growth under one senior roof. No handoffs, no black boxes — just resilient work that ships."
      >
        <StatStrip
          className="mt-12"
          stats={[
            { value: "40+", label: "Products shipped" },
            { value: "98%", label: "Client retention" },
            { value: "12", label: "Senior builders" },
            { value: "24/7", label: "Production support" },
          ]}
        />
      </PageHero>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Every discipline required to launch."
            description="Engage us for a focused sprint or hand us the entire product lifecycle. Every engagement gets direct senior attention."
          />

          {services.length > 0 ? (
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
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
            <div className="panel mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="font-sans text-sm" style={{ color: "var(--muted-foreground)" }}>
                Services are being updated. Contact us directly to scope your project.
              </p>
              <Link href="/contacts" className="btn-brand">
                Get in touch
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-6 md:grid-cols-[1.28fr_0.92fr]">
          <SpotlightCard className="p-6 sm:p-8 lg:p-9">
            <span className="label-mono">How we work</span>
            <h2 className="section-title mt-3">A process built for momentum.</h2>
            <p className="section-subtitle">
              Small weekly increments, transparent previews, and clear decisions at every stage.
            </p>

            <div className="mt-8 divide-y border-t" style={{ borderColor: "var(--border)" }}>
              {process.map(([step, title, text]) => (
                <div
                  key={step}
                  className="grid gap-2 py-4 sm:grid-cols-[44px_128px_1fr] sm:items-center"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="font-mono text-xs font-medium" style={{ color: "var(--primary)" }}>
                    {step}
                  </span>
                  <span className="font-sans text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    {title}
                  </span>
                  <span className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-7 sm:p-8">
            <div>
              <div
                className="mb-6 flex items-center justify-between border-b pb-4"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-2">
                  <Terminal className="size-4" style={{ color: "var(--primary)" }} aria-hidden="true" />
                  <span className="label-mono">Engagement cadence</span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full opacity-75" style={{ background: "var(--field-dim)" }} />
                  <span className="size-2 rounded-full opacity-75" style={{ background: "var(--field-mid)" }} />
                  <span className="size-2 rounded-full opacity-75" style={{ background: "var(--primary)" }} />
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  ["Kickoff & architecture", "1 week"],
                  ["Design system & flows", "2–3 weeks"],
                  ["Engineering sprints", "Weekly drops"],
                  ["Production launch", "Zero downtime"],
                ].map(([label, time]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border px-4 py-3"
                    style={{
                      borderColor: "var(--border)",
                      background: "color-mix(in oklab, var(--muted) 55%, transparent)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                      <CheckCircle2 className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
                      {label}
                    </span>
                    <span style={{ color: "var(--muted-foreground)" }}>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t pt-5" style={{ borderColor: "var(--border)" }}>
              <p className="label-mono">Engineering capacity</p>
              <p className="mt-2 flex items-center gap-2 font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
                <span className="blink-soft size-2 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
                Accepting new Q1 2027 engagements
              </p>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <ContactCta
        eyebrow="Start here"
        title="Not sure which engagement fits best?"
        description="Describe the outcome you're aiming for. We'll tell you what it takes — and what it doesn't."
      />
    </>
  );
}
