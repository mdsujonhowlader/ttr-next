import { getServices } from "@/actions/servicAction";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import StatStrip from "@/components/site/StatStrip";
import ServiceCard from "@/components/services/ServiceCard";

export const metadata = {
  title: "Services - The Tech Resolver",
  description:
    "Professional web development, digital marketing, SEO, mobile apps, UI/UX design, and e-commerce solutions.",
};

const process = [
  ["01", "Discover", "We map the problem, the users and the constraints."],
  ["02", "Design", "We turn the strategy into flows, systems and interfaces."],
  ["03", "Build", "We ship in small, reviewable increments."],
  ["04", "Scale", "We measure, tune and support what goes live."],
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        eyebrow="01 / Services"
        title={
          <>
            What we do,
            <br />
            <span style={{ color: "var(--primary)" }}>end to end.</span>
          </>
        }
        description="Strategy, design, engineering and growth in one senior team. No handoffs, no black boxes — just clear work that ships."
      >
        <StatStrip
          className="mt-10"
          stats={[
            { value: "8+", label: "Years building" },
            { value: "50+", label: "Products shipped" },
            { value: "12", label: "Specialists" },
            { value: "24/7", label: "Support" },
          ]}
        />
      </PageHero>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Every discipline you need"
            description="Pick one service or bring us the whole problem. Each engagement gets the same senior attention."
          />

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

      <section className="section-block">
        <div className="site-container grid gap-px border" style={{ borderColor: "var(--border)", background: "var(--border)" }}>
          <div className="p-6 sm:p-8" style={{ background: "var(--background)" }}>
            <span className="label-mono">How we work</span>
            <h2 className="section-title mt-4">A process built for momentum</h2>
            <p className="section-subtitle">
              Small steps, visible progress, and a clear decision at every stage.
            </p>
            <div className="mt-8 border-t" style={{ borderColor: "var(--border)" }}>
              {process.map(([step, title, text]) => (
                <div
                  key={step}
                  className="grid gap-2 border-b py-4 sm:grid-cols-[40px_120px_1fr] sm:items-center"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>
                    {step}
                  </span>
                  <span className="font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
                    {title}
                  </span>
                  <span className="font-mono text-xs leading-6" style={{ color: "var(--muted-foreground)" }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel font-mono text-xs leading-7" style={{ color: "var(--muted-foreground)" }}>
            <div
              className="mb-4 flex items-center gap-2 border-b pb-3"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="size-2" style={{ background: "var(--field-dim)" }} />
              <span className="size-2" style={{ background: "var(--field-mid)" }} />
              <span className="size-2" style={{ background: "var(--primary)" }} />
              <span className="ml-2 label-mono">~/engagement</span>
            </div>
            <p><span style={{ color: "var(--primary)" }}>›</span> kickoff — 1 week</p>
            <p><span style={{ color: "var(--field-crest)" }}> </span> design — 2 to 4 weeks</p>
            <p><span style={{ color: "var(--primary)" }}>›</span> build — weekly releases</p>
            <p><span style={{ color: "var(--field-crest)" }}> </span> launch — zero drama</p>
            <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <p className="label-mono">Current status</p>
              <p className="mt-2 flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                <span className="blink-soft size-1.5" style={{ background: "var(--primary)" }} />
                accepting new projects
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Start here"
        title="Not sure which service you need?"
        description="Describe the outcome you want. We'll tell you what it takes — and what it doesn't."
      />
    </>
  );
}
