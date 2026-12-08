import { getPageContent } from "@/actions/pageContentAction";
import { getReviews } from "@/actions/reviewAction";
import ReviewSection from "@/components/ReviewSection";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";
import StatStrip from "@/components/site/StatStrip";
import { ArrowUpRight, Compass, Cpu, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us",
  description:
    "Learn about The Tech Resolver — a software engineering company delivering enterprise web applications, AI workflows, and scalable cloud platforms.",
};

const founders = [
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
];

const principles = [
  {
    icon: Compass,
    title: "Clarity before code",
    description:
      "We invest early in sharp product framing and architectural decisions so sprints stay calm and predictable.",
  },
  {
    icon: Cpu,
    title: "Senior ownership",
    description:
      "You work directly with the engineers and designers building your product — zero telephone games.",
  },
  {
    icon: Sparkles,
    title: "Craft that converts",
    description:
      "Every interaction, loading state, and millisecond of performance is tuned to earn user trust.",
  },
];

export default async function AboutPage() {
  const [aboutContent, reviews] = await Promise.all([
    getPageContent("about"),
    getReviews(),
  ]);
  const teamFounders =
    Array.isArray(aboutContent?.founders) && aboutContent.founders.length > 0
      ? aboutContent.founders
      : founders;
  const heroImg = aboutContent?.heroImage || "/developer-team.jpg";

  return (
    <>
      <PageHero
        eyebrow="04 / About"
        title={
          <>
            {aboutContent?.heroTitlePrimary || "Small senior team."}
            <br />
            <span className="banded-text">
              {aboutContent?.heroTitleAccent || "Outsized range."}
            </span>
          </>
        }
        description={
          aboutContent?.heroDescription ||
          "We built The Tech Resolver around a simple conviction: senior engineers working closely together deliver more reliable enterprise software than traditional outsourcing ever can."
        }
      >
        <div
          className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border sm:mt-12 sm:aspect-[21/9]"
          style={{
            borderColor: "var(--border-strong)",
            boxShadow: "var(--shadow-elevated)",
          }}
        >
          <Image
            src={heroImg}
            alt="The Tech Resolver engineering team collaborating"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1152px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--background) 88%, transparent), transparent 65%)",
            }}
          />
          <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7">
            <div>
              <p className="label-mono">Company headquarters</p>
              <p
                className="mt-1 font-sans text-sm font-medium sm:text-base"
                style={{ color: "var(--foreground)" }}
              >
                {aboutContent?.headquarters ||
                  "Dhaka, Bangladesh · Partnering with teams worldwide"}
              </p>
            </div>
            <Link href="/contacts" className="btn-brand">
              Work with us
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container">
          <StatStrip
            stats={[
              { value: "40+", label: "Products shipped" },
              { value: "98%", label: "Client retention" },
              { value: "12", label: "Senior builders" },
              { value: "03", label: "Industry awards" },
            ]}
          />
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 md:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div>
            <span className="label-mono">Our mission</span>
            <h2 className="section-title mt-3">
              Making great software feel dependable, not accidental.
            </h2>
          </div>
          <div
            className="max-w-[62ch] space-y-5 font-sans text-base leading-relaxed text-pretty"
            style={{ color: "var(--muted-foreground)" }}
          >
            <p>
              We founded The Tech Resolver to take the guesswork out of shipping
              ambitious software. That means honest scoping, direct access to
              the engineers doing the work, and a relentless bias toward
              shipping real value over process theatre.
            </p>
            <p>
              Today we partner with founders and growing companies globally to
              design, architect, and scale digital products. The frameworks
              evolve — our discipline does not: understand the problem deeply,
              make the cleanest architectural choice, and iterate relentlessly.
            </p>
            <div
              className="rounded-xl border-l-2 py-1 pl-5"
              style={{ borderColor: "var(--primary)" }}
            >
              <p
                className="font-sans text-base font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Quality, trust, and continuous improvement — in that order.
              </p>
            </div>
          </div>
        </div>

        <div className="site-container mt-14 grid gap-4 sm:grid-cols-3">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={item.title} className="p-6">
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
                <h3
                  className="mt-5 font-sans text-base font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 font-sans text-sm leading-relaxed text-pretty"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Leadership"
            title="The builders you'll actually work with."
            description="No account-manager insulation. Key product and architecture decisions happen directly in the room with our founders."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 sm:mt-12">
            {teamFounders.map((founder, index) => (
              <SpotlightCard
                key={founder.name}
                as="article"
                className="flex flex-col overflow-hidden"
              >
                <div className="grid gap-6 p-6 sm:grid-cols-[180px_1fr] sm:p-7">
                  <div
                    className="relative aspect-square overflow-hidden rounded-xl border"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                    }}
                  >
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      fill
                      sizes="(min-width: 640px) 180px, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className="font-mono text-xs font-medium"
                          style={{ color: "var(--primary)" }}
                        >
                          0{index + 1}
                        </span>
                        <span className="label-mono">{founder.role}</span>
                      </div>
                      <h3
                        className="mt-2.5 font-sans text-xl font-semibold tracking-tight"
                        style={{ color: "var(--foreground)" }}
                      >
                        {founder.name}
                      </h3>
                      <p
                        className="mt-3 font-sans text-sm leading-relaxed text-pretty"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {founder.body}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="mt-auto border-t px-6 py-4 sm:px-7"
                  style={{
                    borderColor: "var(--border)",
                    background: "color-mix(in oklab, var(--muted) 45%, var(--card))",
                  }}
                >
                  <p
                    className="font-sans text-sm font-medium italic"
                    style={{ color: "var(--foreground)" }}
                  >
                    “{founder.quote}”
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <ReviewSection reviews={reviews} />

      <ContactCta
        eyebrow="Join forces"
        title="Let's build something worth shipping."
        description="Bring us the ambiguous, the ambitious, or the overdue. We're ready to roll up our sleeves."
      />
    </>
  );
}
