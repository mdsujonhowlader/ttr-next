"use client";

export default function DashboardError({ reset }) {
  return (
    <div className="panel mx-auto my-12 max-w-lg text-center">
      <span className="label-mono" style={{ color: "var(--field-dim)" }}>
        Dashboard Error
      </span>
      <h1
        className="mt-2 font-sans text-xl font-semibold"
        style={{ color: "var(--foreground)" }}
      >
        Something went wrong
      </h1>
      <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
        This dashboard section could not be loaded. Try refreshing the view.
      </p>
      <button
        type="button"
        onClick={reset}
        className="btn-brand mt-5 px-5 py-2.5 text-sm"
      >
        Try again
      </button>
    </div>
  );
}
