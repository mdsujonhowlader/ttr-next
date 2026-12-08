export const DEFAULT_PAGE_CONTENT = {
  home: {
    heroPill: "Enterprise software & AI engineering company",
    heroBadge: "Booking Q1 2027",
    heroTitlePrimary: "We engineer enterprise software",
    heroTitleAccent: "that powers modern business.",
    heroSubtitle:
      "The Tech Resolver is a full-cycle software development company building custom web & mobile platforms, autonomous AI workflows, and cloud infrastructure for high-growth enterprises worldwide.",
    guarantees: [
      "Dedicated senior software engineers",
      "Weekly production releases",
      "Enterprise SLA & 24h response",
    ],
    stats: [
      { prefix: "", numeric: 40, suffix: "+", label: "Enterprise systems shipped" },
      { prefix: "", numeric: 98, suffix: "%", label: "Client retention rate" },
      { prefix: "", numeric: 12, suffix: "", label: "Senior software engineers" },
      { prefix: "< ", numeric: 24, suffix: "h", label: "Engineering response SLA" },
    ],
    processEyebrow: "04 / Engineering standard",
    processTitle: "How we ship — without agency drag.",
    processDescription:
      "No layers of account managers or bloated slide decks. You collaborate directly with senior product engineers who own every detail.",
    processSteps: [
      {
        number: "01",
        title: "Architecture & Scope",
        duration: "Week 1",
        description:
          "We unpack business goals, technical constraints, and user flows into a concrete roadmap with zero ambiguity.",
      },
      {
        number: "02",
        title: "Design Systems & Prototypes",
        duration: "Weeks 2–3",
        description:
          "Interactive high-craft interfaces, tokenized component systems, and rapid validation before writing heavy code.",
      },
      {
        number: "03",
        title: "Senior Engineering Sprints",
        duration: "Weekly drops",
        description:
          "Clean, maintainable production code shipped to staging every week — directly by the engineers designing it.",
      },
      {
        number: "04",
        title: "Launch, Telemetry & Scale",
        duration: "Ongoing",
        description:
          "Hardened security, Core Web Vitals optimization, analytics instrumentation, and continuous post-launch support.",
      },
    ],
  },
  about: {
    heroTitlePrimary: "Small senior team.",
    heroTitleAccent: "Outsized range.",
    heroDescription:
      "We built The Tech Resolver around a simple conviction: senior engineers working closely together deliver more reliable enterprise software than traditional outsourcing ever can.",
    heroImage: "/developer-team.jpg",
    headquarters: "Dhaka, Bangladesh · Partnering with teams worldwide",
    principles: [
      {
        title: "Clarity before code",
        description:
          "We invest early in sharp product framing and architectural decisions so sprints stay calm and predictable.",
      },
      {
        title: "Senior ownership",
        description:
          "You work directly with the engineers and designers building your product — zero telephone games.",
      },
      {
        title: "Craft that converts",
        description:
          "Every interaction, loading state, and millisecond of performance is tuned to earn user trust.",
      },
    ],
    founders: [
      {
        name: "Md. Tanvirul Islam Tanvir",
        role: "Co-Founder & CEO",
        image: "/teams/tanvir.jpg",
        body: "The future of software development is bright and filled with limitless possibilities. Emerging technologies like artificial intelligence, machine learning, cloud computing, and automation are changing how we build. These advances let us craft faster, smarter applications and solve problems that did not have good answers before.",
        quote: "Build the thing, learn from it, then build the next one better.",
      },
      {
        name: "Md. Sujon Howlader",
        role: "Co-Founder & CTO",
        image: "/teams/sujon.jpg",
        body: "Software is moving toward scalable, secure, and intelligent systems. I care about the unglamorous parts — architecture, performance, reliability — because that is what lets a good idea survive real users. Our job is to make ambitious products feel effortless.",
        quote: "Good engineering is what makes good design credible.",
      },
    ],
  },
  digitalMarketing: {
    heroTitlePrimary: "Marketing engineered",
    heroTitleAccent: "to move real numbers.",
    heroDescription:
      "Full-funnel digital marketing engineered for measurable ROI — technical SEO, paid acquisition, conversion optimization, and analytics.",
    heroImage: "/digitalmarketing.jpg",
    reasons: [
      "Transparent live reporting with zero vanity metrics",
      "Direct collaboration with growth engineers & strategists",
      "Conversion-engineered landing pages built in-house",
      "Full-funnel attribution from first click to closed revenue",
      "Modern analytics, experimentation, and automation stack",
    ],
  },
};

export function mergePageContent(section, docData) {
  const base = DEFAULT_PAGE_CONTENT[section] || {};
  if (!docData || typeof docData !== "object") {
    return structuredClone(base);
  }
  return {
    ...structuredClone(base),
    ...docData,
  };
}
