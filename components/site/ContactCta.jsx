import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import SectionHeading from "./SectionHeading";

export default function ContactCta({
  eyebrow = "Next step",
  title = "Have a project in mind?",
  description = "Tell us what you're building. We'll come back with ideas, a clear scope and a realistic timeline.",
  href = "/contacts",
  label = "Start a project",
}) {
  return (
    <section className="section-block">
      <div className="site-container">
        <div className="border p-6 sm:p-10" style={{ borderColor: "var(--border)" }}>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href} className="btn-brand">
              {label}
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link href="/projects" className="btn-ghost">
              See our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
