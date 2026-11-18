"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <section className="site-container flex min-h-[60vh] items-center justify-center py-20">
      <div className="panel max-w-xl text-center">
        <div className="flex items-center justify-center gap-2">
          <span className="size-1.5" style={{ background: "var(--field-dim)" }} />
          <span className="label-mono">Error / 500</span>
        </div>
        <h1
          className="mt-5 font-sans text-2xl font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Something went wrong
        </h1>
        <p className="section-subtitle mx-auto">
          We couldn&apos;t load this page. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="btn-brand">
            Try again
          </button>
          <Link href="/" className="btn-ghost">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
