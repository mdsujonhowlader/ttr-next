import ReviewSection from "@/components/ReviewSection";
import ContactCta from "@/components/site/ContactCta";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import StatStrip from "@/components/site/StatStrip";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us - The Tech Resolver",
  description:
    "Learn about The Tech Resolver - a professional software company delivering innovative digital solutions.",
};

const founders = [
  {
    name: "Md. Tanvirul Islam Tanvir",
    role: "Co-Founder & CEO",
    image: "/teams/tanvir.jpg",
    body: "The future of software development is bright and filled with limitless possibilities. Emerging technologies like artificial intelligence, machine learning, cloud computing and automation are changing how we build. I believe these advances let us create faster, smarter applications and solve problems that did not have good answers before.",
    quote: "Build the thing, learn from it, then build the next one better.",
  },
  {
    name: "Md. Sujon Howlader",
    role: "Co-Founder & CTO",
    image: "/teams/sujon.jpg",
    body: "Software is moving toward scalable, secure and intelligent systems. I care about the unglamorous parts — architecture, performance, reliability — because that is what lets a good idea survive real users. Our job is to make ambitious products feel effortless.",
    quote: "Good engineering is what makes good design credible.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="04 / About"
        title={
          <>
            Small team.
            <br />
            <span style={{ color: "var(--primary)" }}>Wide range.</span>
          </>
        }
        description="We are a digital product studio built around one idea: senior people, working closely, shipping things that matter."
      >
        <div className="relative mt-10 aspect-[21/8] overflow-hidden border" style={{ borderColor: "var(--border)" }}>
          <Image
            src="/developer-team.jpg"
            alt="The team working together"
            fill
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, var(--background), transparent 70%)" }}
          />
          <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-4">
            <p className="label-mono">Badda, Dhaka · Working everywhere</p>
            <Link href="/contacts" className="btn-brand">
              Work with us
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </PageHero>

      <section className="section-block">
        <div className="site-container">
          <StatStrip
            stats={[
              { value: "02+", label: "Years together" },
              { value: "10+", label: "Projects delivered" },
              { value: "12", label: "Team members" },
              { value: "03", label: "Awards" },
            ]}
          />
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          <div>
            <span className="label-mono">Our goal</span>
            <h2 className="section-title mt-4">Satisfied clients, local and global</h2>
          </div>
          <div className="space-y-5 font-mono text-sm leading-7" style={{ color: "var(--muted-foreground)" }}>
            <p>
              We started The Tech Resolver to make good software feel less like a
              lottery. That means clear scopes, direct access to the people doing
              the work, and a bias toward shipping instead of theatre.
            </p>
            <p>
              Today we help teams across the world design, build and grow digital
              products. The tools change. The approach does not: understand the
              problem, make the smallest right decision, and keep improving.
            </p>
            <div className="border-l-2 pl-5" style={{ borderColor: "var(--primary)" }}>
              <p className="font-sans text-base font-medium" style={{ color: "var(--foreground)" }}>
                Quality, trust, and continuous improvement — in that order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Founders"
            title="The people you'll actually work with"
            description="No account-manager layer. The decisions get made in the room with the builders."
          />

          <div className="mt-10 space-y-4">
            {founders.map((founder, index) => (
              <article
                key={founder.name}
                className="grid gap-6 border p-4 sm:p-6 lg:grid-cols-[280px_1fr]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="relative aspect-square overflow-hidden" style={{ background: "var(--muted)" }}>
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className={`object-cover ${index === 1 ? "grayscale" : ""}`}
                  />
                </div>
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="label-mono">{founder.role}</span>
                    </div>
                    <h3
                      className="mt-4 font-sans text-xl font-semibold tracking-tight"
                      style={{ color: "var(--foreground)" }}
                    >
                      {founder.name}
                    </h3>
                    <p
                      className="mt-4 max-w-2xl font-mono text-xs leading-6"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {founder.body}
                    </p>
                  </div>
                  <p
                    className="border-t pt-4 font-sans text-sm font-medium"
                    style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                  >
                    “{founder.quote}”
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ReviewSection />

      <ContactCta
        eyebrow="Join us"
        title="Let's make something worth shipping"
        description="Bring us the ambiguous, the ambitious or the overdue. We are ready."
      />
    </>
  );
}
