import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[65vh] items-center justify-center py-20">
      <div className="panel max-w-lg text-center sm:p-10">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <span className="size-1.5 rounded-full" style={{ background: "var(--field-dim)" }} aria-hidden="true" />
          <span className="label-mono">Error / 404</span>
        </div>
        <h1 className="section-title mt-5">Page not found</h1>
        <p className="section-subtitle mx-auto text-sm">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link href="/" className="btn-brand mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
