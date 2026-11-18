import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[60vh] items-center justify-center py-20">
      <div className="panel max-w-xl text-center">
        <div className="flex items-center justify-center gap-2">
          <span className="size-1.5" style={{ background: "var(--field-dim)" }} />
          <span className="label-mono">Error / 404</span>
        </div>
        <h1
          className="mt-5 font-sans text-2xl font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Page not found
        </h1>
        <p className="section-subtitle mx-auto">
          The page you are looking for does not exist.
        </p>
        <Link href="/" className="btn-brand mt-8">
          Back home
        </Link>
      </div>
    </section>
  );
}
