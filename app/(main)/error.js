"use client";

import { RefreshCw } from "lucide-react";
import Link from "next/link";

export default function Error({ reset }) {
  return (
    <section className="site-container flex min-h-[65vh] items-center justify-center py-20">
      <div className="panel max-w-lg text-center sm:p-10">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <span className="size-1.5 rounded-full" style={{ background: "var(--field-dim)" }} aria-hidden="true" />
          <span className="label-mono">Error / 500</span>
        </div>
        <h1 className="section-title mt-5">Something went wrong</h1>
        <p className="section-subtitle mx-auto text-sm">
          We couldn&apos;t load this page right now. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-brand">
            <RefreshCw className="size-4" aria-hidden="true" />
            Try again
          </button>
          <Link href="/" className="btn-ghost">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
