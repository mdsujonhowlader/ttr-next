import SectionHeading from "@/components/site/SectionHeading";
import { ArrowUpRight, Compass, Layers, Quote, Rocket, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const defaultSteps = [
  {
    number: "01",
    title: "Listen & Plan Clearly",
    duration: "Week 1",
    description:
      "We start by understanding your customers, business goals, and budget — then map out a clear roadmap with zero technical jargon.",
  },
  {
    number: "02",
    title: "Design for Simplicity",
    duration: "Weeks 2–3",
    description:
      "You see clickable prototypes before heavy development starts, ensuring every screen feels effortless for your customers.",
  },
  {
    number: "03",
    title: "Build in Weekly Drops",
    duration: "Weekly",
    description:
      "You review working software every week — no disappearing for months, no surprises, just steady visible progress.",
  },
  {
    number: "04",
    title: "Launch, Protect & Grow",
    duration: "Ongoing",
    description:
      "We handle secure deployment, speed optimization, monitoring, and ongoing improvements as your business scales.",
  },
];

const defaultFounders = [
  {
    name: "Md. Tanvirul Islam Tanvir",
    role: "Co-Founder & CEO",
    image: "/teams/tanvir.jpg",
    body: "Technology should never feel complicated to the people using it. Whether we build a custom platform or an AI workflow, our goal is simple: solve real business bottlenecks and help our clients grow with confidence.",
    quote: "Build the thing, learn from it, then build the next one better.",
  },
  {
    name: "Md. Sujon Howlader",
    role: "Co-Founder & CTO",
    image: "/teams/sujon.jpg",
    body: "The unglamorous parts of software — clean architecture, strong security, and fast load times — are what protect a business when real customers arrive. Good engineering is what makes great design trustworthy.",
    quote: "Good engineering is what makes good design credible.",
  },
];

const stepIcons = [Compass, Layers, Rocket, ShieldCheck];

export default function EngineerThoughtsSection({
  homeContent = null,
  aboutContent = null,
}) {
  const steps =
    Array.isArray(homeContent?.processSteps) && homeContent.processSteps.length > 0
      ? homeContent.processSteps
      : defaultSteps;

  const founders =
    Array.isArray(aboutContent?.founders) && aboutContent.founders.length > 0
      ? aboutContent.founders
      : defaultFounders;

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container space-y-16">
        {/* Part 1: How We Think */}
        <div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="04 / How we think"
              title={
                homeContent?.processTitle ||
                "Clear thinking, simple process, dependable delivery."
              }
              description={
                homeContent?.processDescription ||
                "Great software starts with listening to your business — not throwing buzzwords at you. Here is how we take ideas to reliable reality."
              }
            />
            <Link href="/about" className="btn-ghost w-fit shrink-0">
              Meet our team
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => {
              const Icon = stepIcons[idx % stepIcons.length];
              return (
                <div
                  key={step.number || idx}
                  className="panel flex h-full flex-col justify-between gap-4 p-6 transition-colors duration-200 hover:border-[var(--primary)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="flex size-10 items-center justify-center rounded-xl border"
                        style={{
                          borderColor:
                            "color-mix(in oklab, var(--primary) 30%, var(--border))",
                          background:
                            "color-mix(in oklab, var(--primary) 12%, var(--muted))",
                          color: "var(--primary)",
                        }}
                      >
                        <Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <span
                        className="rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem]"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--muted-foreground)",
                        }}
                      >
                        {step.duration}
                      </span>
                    </div>

                    <p
                      className="mt-5 font-mono text-xs"
                      style={{ color: "var(--primary)" }}
                    >
                      Step {step.number || String(idx + 1).padStart(2, "0")}
                    </p>
                    <h3
                      className="mt-1 font-sans text-base font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="mt-2 font-sans text-sm leading-relaxed"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Engineer & Leadership Thoughts */}
        <div>
          <div className="mb-8 flex flex-col gap-2">
            <span className="label-mono">Engineer Thoughts</span>
            <h3
              className="font-sans text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--foreground)" }}
            >
              Perspectives from the engineers behind your product.
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {founders.map((person) => (
              <article
                key={person.name}
                className="group panel grid overflow-hidden p-0 sm:grid-cols-[0.85fr_1.15fr]"
              >
                {/* Hover-expanding portrait image */}
                <div
                  className="relative min-h-[260px] overflow-hidden sm:min-h-full"
                  style={{ background: "var(--muted)" }}
                >
                  <Image
                    src={person.image || "/teams/sujon.jpg"}
                    alt={`${person.name} — ${person.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent sm:hidden"
                  />
                </div>

                {/* Thought & Quote */}
                <div className="flex flex-col justify-between gap-4 p-6">
                  <div>
                    <Quote
                      className="mb-3 size-6 opacity-40"
                      style={{ color: "var(--primary)" }}
                      aria-hidden="true"
                    />
                    <p
                      className="font-sans text-sm leading-relaxed text-pretty"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {person.body}
                    </p>
                    {person.quote && (
                      <blockquote
                        className="mt-4 border-l-2 pl-3 font-sans text-sm font-medium italic"
                        style={{
                          borderColor: "var(--primary)",
                          color: "var(--foreground)",
                        }}
                      >
                        &ldquo;{person.quote}&rdquo;
                      </blockquote>
                    )}
                  </div>

                  <div
                    className="border-t pt-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <p
                      className="font-sans text-sm font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      {person.name}
                    </p>
                    <p
                      className="font-mono text-xs"
                      style={{ color: "var(--primary)" }}
                    >
                      {person.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
