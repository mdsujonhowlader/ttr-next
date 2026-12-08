import { getPageContent } from "@/actions/pageContentAction";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import StatStrip from "@/components/site/StatStrip";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Growth & Digital Marketing",
  description:
    "Full-funnel digital marketing engineered for measurable ROI — technical SEO, paid acquisition, conversion optimization, and analytics.",
};

const services = [
  {
    icon: Search,
    title: "Technical & Organic SEO",
    description:
      "Improve search visibility and compound qualified organic traffic through technical architecture and high-intent content.",
    features: ["Technical SEO audits", "Core Web Vitals", "Semantic schema", "Keyword strategy"],
  },
  {
    icon: MessageCircle,
    title: "Social & Community Growth",
    description:
      "Build durable brand authority and engage decision-makers across high-signal social channels.",
    features: ["Content strategy", "Creative production", "Community loops", "Channel analytics"],
  },
  {
    icon: Target,
    title: "Paid Acquisition (PPC)",
    description:
      "Precision-targeted paid campaigns built around CAC, LTV, and continuous creative experimentation.",
    features: ["Google Search Ads", "Meta & LinkedIn Ads", "Retargeting funnels", "A/B testing"],
  },
  {
    icon: TrendingUp,
    title: "Content & Editorial Systems",
    description:
      "Authoritative content assets that educate buyers, build category trust, and convert pipeline.",
    features: ["Product-led articles", "Case studies", "Interactive visuals", "Lead magnets"],
  },
  {
    icon: Mail,
    title: "Lifecycle & Email Automation",
    description:
      "Automated onboarding and nurture sequences tailored to user behavior and activation milestones.",
    features: ["Lifecycle flows", "Behavioral triggers", "Segmentation", "Deliverability tuning"],
  },
  {
    icon: BarChart3,
    title: "Attribution & Analytics",
    description:
      "Clean event instrumentation and real-time dashboards that tie every campaign directly to revenue.",
    features: ["KPI architecture", "Funnel telemetry", "ROI attribution", "Competitive benchmarks"],
  },
];

const process = [
  ["01", "Audit & Discovery", "We benchmark your funnel, audience, acquisition costs, and technical SEO foundation."],
  ["02", "Channel Strategy", "We build a focused quarterly growth roadmap tied directly to pipeline targets."],
  ["03", "Execution & Creative", "We launch campaigns, landing pages, and tracking with engineering precision."],
  ["04", "Compound & Optimize", "We analyze weekly cohorts, double down on winners, and trim wasted spend."],
];

const reasons = [
  "Transparent live reporting with zero vanity metrics",
  "Direct collaboration with growth engineers & strategists",
  "Conversion-engineered landing pages built in-house",
  "Full-funnel attribution from first click to closed revenue",
  "Modern analytics, experimentation, and automation stack",
];

export default async function DigitalMarketingPage() {
  const content = await getPageContent("digitalMarketing");
  const marketingReasons =
    Array.isArray(content?.reasons) && content.reasons.length > 0
      ? content.reasons
      : reasons;

  return (
    <>
      <PageHero
        eyebrow="06 / Growth"
        title={
          <>
            {content?.heroTitlePrimary || "Marketing engineered"}
            <br />
            <span className="banded-text">
              {content?.heroTitleAccent || "to move real numbers."}
            </span>
          </>
        }
        description={
          content?.heroDescription ||
          "We pair technical product engineering with disciplined growth strategy to help ambitious companies acquire, convert, and retain customers."
        }
      >
        <StatStrip
          className="mt-12"
          stats={[
            { value: "40+", label: "Growth programs" },
            { value: "200%", label: "Typical ROI lift" },
            { value: "98%", label: "Client retention" },
            { value: "< 24h", label: "Reporting & support" },
          ]}
        />
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <SectionHeading
              eyebrow="Full funnel"
              title="Every channel aligned to one revenue goal."
              description="From first search impression to high-converting product pages and retention loops, we engineer demand as a unified system."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contacts" className="btn-brand">
                Start a growth audit
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="#channels" className="btn-ghost">
                Explore channels
              </Link>
            </div>
          </div>

          <div
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border"
            style={{
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-elevated)",
            }}
          >
            <Image
              src="/digitalmarketing.jpg"
              alt="Digital marketing and analytics strategy session"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
            <div
              className="absolute right-4 bottom-4 rounded-xl border px-4 py-3 backdrop-blur-md"
              style={{
                borderColor: "var(--border-strong)",
                background: "color-mix(in oklab, var(--card) 88%, transparent)",
              }}
            >
              <p className="font-sans text-2xl font-semibold tabular-nums" style={{ color: "var(--primary)" }}>
                +200%
              </p>
              <p className="label-mono mt-0.5">Typical ROI growth</p>
            </div>
          </div>
        </div>
      </section>

      <section id="channels" className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Channels"
            title="Capabilities built around outcomes."
            description="No vanity impressions. Every channel is tied to qualified pipeline and measurable business lift."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <SpotlightCard
                  key={service.title}
                  as="article"
                  className="flex flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex size-10 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--muted)",
                      }}
                    >
                      <Icon className="size-4" style={{ color: "var(--primary)" }} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium" style={{ color: "var(--primary)" }}>
                      /{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3
                    className="mt-5 font-sans text-lg font-semibold tracking-tight"
                    style={{ color: "var(--foreground)" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="mt-2 font-sans text-sm leading-relaxed text-pretty"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {service.description}
                  </p>

                  <ul
                    className="mt-6 space-y-2 border-t pt-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 font-sans text-xs"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        <Check className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Methodology"
            title="A repeatable growth loop."
            description="Disciplined experimentation tuned to your market, unit economics, and customer lifecycle."
          />

          <div
            className="mt-10 divide-y rounded-2xl border px-6 sm:px-8"
            style={{
              borderColor: "var(--border)",
              background: "var(--card)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {process.map(([step, title, text]) => (
              <div
                key={step}
                className="grid gap-2 py-5 sm:grid-cols-[52px_200px_1fr] sm:items-center"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="font-mono text-xs font-medium" style={{ color: "var(--primary)" }}>
                  {step}
                </span>
                <span className="font-sans text-base font-semibold" style={{ color: "var(--foreground)" }}>
                  {title}
                </span>
                <span className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              eyebrow="Why The Tech Resolver"
              title="Where growth meets real engineering."
              description="Most agencies stop at slides. Because we also engineer your web platform, we turn insights into shipped conversion lifts fast."
            />
            <ul className="mt-8 space-y-3.5">
              {marketingReasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 font-sans text-sm"
                  style={{ color: "var(--foreground)" }}
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0"
                    style={{ color: "var(--primary)" }}
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <Link href="/contacts" className="btn-brand mt-8">
              Schedule a consultation
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Globe, value: "40+", label: "Launches scaled" },
              { icon: Users, value: "12", label: "Senior specialists" },
              { icon: Smartphone, value: "98+", label: "CWV performance" },
              { icon: BarChart3, value: "24/7", label: "Monitoring" },
            ].map(({ icon: Icon, value, label }) => (
              <SpotlightCard key={label} className="p-6">
                <span
                  className="flex size-10 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--muted)",
                  }}
                >
                  <Icon className="size-4" style={{ color: "var(--primary)" }} aria-hidden="true" />
                </span>
                <p
                  className="mt-5 font-sans text-3xl font-semibold tracking-tight tabular-nums"
                  style={{ color: "var(--foreground)" }}
                >
                  {value}
                </p>
                <p className="label-mono mt-1">{label}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Ready to grow?"
        title="Transform your digital presence."
        description="Let's audit your current funnel and craft a growth program tied to measurable revenue."
        label="Request a growth audit"
      />
    </>
  );
}
