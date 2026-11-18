import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import StatStrip from "@/components/site/StatStrip";
import {
  ArrowUpRight,
  BarChart3,
  Check,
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
  title: "Digital Marketing - The Tech Resolver",
  description:
    "Boost your online presence with our comprehensive digital marketing services including SEO, social media, and PPC.",
};

const services = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    description:
      "Improve visibility on search engines and drive organic traffic to your website.",
    features: ["On-page SEO", "Off-page SEO", "Technical SEO", "Keyword research"],
  },
  {
    icon: MessageCircle,
    title: "Social Media Marketing",
    description:
      "Build brand awareness and engage with your audience across every platform.",
    features: ["Content strategy", "Community management", "Influencer marketing", "Analytics"],
  },
  {
    icon: Target,
    title: "PPC Advertising",
    description:
      "Targeted paid campaigns that deliver measurable results and maximize ROI.",
    features: ["Google Ads", "Facebook Ads", "Retargeting", "A/B testing"],
  },
  {
    icon: TrendingUp,
    title: "Content Marketing",
    description:
      "Create valuable content that attracts, engages and converts your audience.",
    features: ["Blog posts", "Infographics", "Video content", "E-books"],
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Nurture leads and drive conversions with personalized email campaigns.",
    features: ["Newsletter design", "Automation", "Segmentation", "Analytics"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description:
      "Data-driven insight to optimize your strategy and prove what is working.",
    features: ["Performance KPIs", "Monthly reports", "ROI tracking", "Competitor analysis"],
  },
];

const process = [
  ["01", "Discovery", "We analyze your business, audience and goals."],
  ["02", "Strategy", "We build a plan aligned with your objectives."],
  ["03", "Implementation", "We execute with precision and creativity."],
  ["04", "Optimization", "We monitor, analyze and improve continuously."],
];

const reasons = [
  "Transparent reporting and regular updates",
  "Dedicated account manager",
  "Customized strategies for your business",
  "Proven track record of success",
  "Cutting-edge tools and technologies",
];

export default function DigitalMarketingPage() {
  return (
    <>
      <PageHero
        eyebrow="06 / Growth"
        title={
          <>
            Marketing that
            <br />
            <span style={{ color: "var(--primary)" }}>moves numbers.</span>
          </>
        }
        description="We help businesses increase visibility, generate better leads, and achieve measurable growth through data-driven strategy."
      >
        <StatStrip
          className="mt-10"
          stats={[
            { value: "500+", label: "Clients served" },
            { value: "10M+", label: "Impressions" },
            { value: "200%", label: "Average ROI" },
            { value: "98%", label: "Satisfaction" },
          ]}
        />
      </PageHero>

      <section className="section-block">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Channels"
              title="Full-funnel digital marketing"
              description="From the first search to the final conversion, every channel works toward the same goal."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contacts" className="btn-brand">
                Get started
                <ArrowUpRight className="size-3.5" />
              </Link>
              <Link href="#channels" className="btn-ghost">
                Explore services
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border" style={{ borderColor: "var(--border)" }}>
            <Image
              src="/digitalmarketing.jpg"
              alt="Digital marketing workspace"
              fill
              className="object-cover"
            />
            <div
              className="absolute right-4 bottom-4 border px-4 py-3"
              style={{ borderColor: "var(--border)", background: "var(--background)" }}
            >
              <p className="font-sans text-xl font-semibold" style={{ color: "var(--primary)" }}>
                +200%
              </p>
              <p className="label-mono">Typical ROI growth</p>
            </div>
          </div>
        </div>
      </section>

      <section id="channels" className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="What we do"
            title="Services built around outcomes"
            description="No vanity metrics. Each engagement is tied to a number that matters to your business."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="flex flex-col border p-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center border" style={{ borderColor: "var(--border)" }}>
                      <Icon className="size-4" style={{ color: "var(--primary)" }} />
                    </span>
                    <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="mt-5 font-sans text-base font-semibold tracking-tight"
                    style={{ color: "var(--foreground)" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="mt-2 font-mono text-[11px] leading-5"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 font-mono text-[11px]"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        <Check className="size-3" style={{ color: "var(--primary)" }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Approach"
            title="A process that repeats"
            description="The same four steps, every time — tuned to your market and your numbers."
          />
          <div className="mt-10 border-t" style={{ borderColor: "var(--border)" }}>
            {process.map(([step, title, text]) => (
              <div
                key={step}
                className="grid gap-2 border-b py-5 sm:grid-cols-[48px_180px_1fr] sm:items-center"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>{step}</span>
                <span className="font-sans text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                  {title}
                </span>
                <span className="font-mono text-xs leading-6" style={{ color: "var(--muted-foreground)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why us"
              title="Why teams choose The Tech Resolver"
              description="Creativity paired with data, and a team that stays accountable after launch."
            />
            <ul className="mt-8 space-y-3">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-center gap-2 font-mono text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <span className="size-1.5" style={{ background: "var(--primary)" }} />
                  {reason}
                </li>
              ))}
            </ul>
            <Link href="/contacts" className="btn-brand mt-8">
              Schedule a consultation
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Globe, value: "150+", label: "Websites launched" },
              { icon: Users, value: "50+", label: "Team members" },
              { icon: Smartphone, value: "100%", label: "Client focus" },
              { icon: BarChart3, value: "24/7", label: "Support" },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="border p-5"
                style={{ borderColor: "var(--border)" }}
              >
                <Icon className="size-5" style={{ color: "var(--primary)" }} />
                <p className="mt-5 font-sans text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
                  {value}
                </p>
                <p className="label-mono mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Ready?"
        title="Transform your digital presence"
        description="Let's discuss your marketing goals and build a plan that fits them."
        label="Get started"
      />
    </>
  );
}
