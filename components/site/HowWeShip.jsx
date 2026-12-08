import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import { Compass, Layers, Rocket, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Architecture & Scope",
    duration: "Week 1",
    icon: Compass,
    description:
      "We unpack business goals, technical constraints, and user flows into a concrete roadmap with zero ambiguity.",
  },
  {
    number: "02",
    title: "Design Systems & Prototypes",
    duration: "Weeks 2–3",
    icon: Layers,
    description:
      "Interactive high-craft interfaces, tokenized component systems, and rapid validation before writing heavy code.",
  },
  {
    number: "03",
    title: "Senior Engineering Sprints",
    duration: "Weekly drops",
    icon: Rocket,
    description:
      "Clean, maintainable production code shipped to staging every week — directly by the engineers designing it.",
  },
  {
    number: "04",
    title: "Launch, Telemetry & Scale",
    duration: "Ongoing",
    icon: ShieldCheck,
    description:
      "Hardened security, Core Web Vitals optimization, analytics instrumentation, and continuous post-launch support.",
  },
];

const stepIcons = [Compass, Layers, Rocket, ShieldCheck];

export default function HowWeShip({ content = null }) {
  const processSteps =
    Array.isArray(content?.processSteps) && content.processSteps.length > 0
      ? content.processSteps.map((s, idx) => ({
          ...s,
          number: s.number || String(idx + 1).padStart(2, "0"),
          icon: stepIcons[idx % stepIcons.length],
        }))
      : steps;

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <SectionHeading
          eyebrow={content?.processEyebrow || "04 / Engineering standard"}
          title={content?.processTitle || "How we ship — without agency drag."}
          description={
            content?.processDescription ||
            "No layers of account managers or bloated slide decks. You collaborate directly with senior product engineers who own every detail."
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.06}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className="flex size-10 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--muted)",
                        color: "var(--primary)",
                      }}
                    >
                      <Icon className="size-4" aria-hidden="true" />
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
                    className="mt-6 font-mono text-xs font-medium"
                    style={{ color: "var(--primary)" }}
                  >
                    Phase {step.number}
                  </p>
                  <h3
                    className="mt-1.5 font-sans text-lg font-semibold tracking-tight"
                    style={{ color: "var(--foreground)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-pretty"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {step.description}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
