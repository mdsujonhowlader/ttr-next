import SectionHeading from "@/components/site/SectionHeading";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const todaysWorldPoints = [
  "Fast, mobile-first websites & apps that earn customer trust in seconds",
  "Practical AI workflows that eliminate repetitive manual tasks",
  "Connected cloud platforms that scale effortlessly as your business grows",
];

const securityPoints = [
  "End-to-end encryption protecting customer & business data everywhere",
  "Role-based access controls, secure sessions & OWASP-hardened code",
  "Automated daily backups, monitoring & 99.98% uptime reliability",
];

const securityPillars = [
  {
    icon: Lock,
    title: "Data Encryption",
    desc: "Sensitive data encrypted in transit (TLS) and securely hashed at rest.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    desc: "Input validation, XSS/CSRF protection, and regular security audits.",
  },
  {
    icon: Server,
    title: "High Availability",
    desc: "Resilient cloud hosting, automated backups, and zero-downtime releases.",
  },
  {
    icon: Globe2,
    title: "Compliance Ready",
    desc: "Built around modern global privacy and GDPR-friendly best practices.",
  },
];

export default function TodaysWorldSecuritySection() {
  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="03 / Today's world & security"
          title="Built for today's digital world. Protected like a vault."
          description="Modern businesses compete on speed, customer experience, and trust. We combine forward-looking software with rock-solid security from day one."
        />

        {/* Two bold 1:1 Square Visual Banners with full-card hover-expanding images */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Square Banner 1: Today's World */}
          <div
            className="group relative flex aspect-square min-h-[430px] flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--card)",
              boxShadow: "var(--shadow-elevated)",
            }}
          >
            <div className="absolute inset-3 overflow-hidden rounded-2xl transition-all duration-500 ease-out group-hover:inset-0 group-hover:rounded-3xl">
              <Image
                src="/home/todays-world.jpg"
                alt="Connected modern digital business infrastructure"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(9, 9, 11, 0.94) 0%, rgba(9, 9, 11, 0.62) 52%, rgba(9, 9, 11, 0.25) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-black/55 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Today&apos;s World
              </span>
              <span className="font-mono text-xs text-zinc-300">01</span>
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Software is how modern businesses win &amp; keep customers.
              </h3>
              <p className="max-w-lg font-sans text-sm leading-relaxed text-zinc-200">
                Today&apos;s customers expect instant, seamless digital
                experiences. We help you modernize outdated processes with clean
                web platforms, mobile apps, and practical AI automation.
              </p>
              <ul className="space-y-2 pt-1">
                {todaysWorldPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 font-sans text-xs text-zinc-100 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 transition-transform duration-300 group-hover:translate-x-1"
                >
                  See how we modernize businesses
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Square Banner 2: Enterprise Security */}
          <div
            className="group relative flex aspect-square min-h-[430px] flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--card)",
              boxShadow: "var(--shadow-elevated)",
            }}
          >
            <div className="absolute inset-3 overflow-hidden rounded-2xl transition-all duration-500 ease-out group-hover:inset-0 group-hover:rounded-3xl">
              <Image
                src="/home/enterprise-security.jpg"
                alt="Enterprise cybersecurity and data protection shield"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(9, 9, 11, 0.95) 0%, rgba(9, 9, 11, 0.62) 52%, rgba(9, 9, 11, 0.25) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-black/55 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Security &amp; Trust
              </span>
              <span className="font-mono text-xs text-zinc-300">02</span>
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Security is never an afterthought — it&apos;s built into every layer.
              </h3>
              <p className="max-w-lg font-sans text-sm leading-relaxed text-zinc-200">
                Your customers trust you with their data and payments. We design
                every system with strict security standards, encrypted data
                flows, and resilient uptime so your business stays protected.
              </p>
              <ul className="space-y-2 pt-1">
                {securityPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 font-sans text-xs text-zinc-100 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/contacts"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 transition-transform duration-300 group-hover:translate-x-1"
                >
                  Discuss your security requirements
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clean Security Assurance Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {securityPillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="panel flex flex-col gap-3 p-5">
              <span
                className="flex size-10 items-center justify-center rounded-xl border"
                style={{
                  borderColor:
                    "color-mix(in oklab, var(--primary) 30%, var(--border))",
                  background:
                    "color-mix(in oklab, var(--primary) 10%, var(--muted))",
                  color: "var(--primary)",
                }}
              >
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              <h4
                className="font-sans text-sm font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                {title}
              </h4>
              <p
                className="font-sans text-xs leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
