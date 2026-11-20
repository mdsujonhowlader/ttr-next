"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const logos = [
  { name: "GMG", src: "/company/gmg.png" },
  { name: "Omnigo", src: "/company/omnigo.png" },
  { name: "SmarterServices", src: "/company/smarterservices.png" },
  { name: "GMG", src: "/company/gmg.png" },
  { name: "Omnigo", src: "/company/omnigo.png" },
  { name: "SmarterServices", src: "/company/smarterservices.png" },
];

const highlights = [
  { value: "40+", label: "Products shipped" },
  { value: "98%", label: "Client retention" },
  { value: "12", label: "Senior builders" },
  { value: "< 24h", label: "Response SLA" },
];

function LogoRow({ duplicate = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
      aria-hidden={duplicate || undefined}
    >
      {logos.map((logo, i) => (
        <div
          key={`${logo.name}-${i}`}
          className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border px-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:w-44"
          style={{
            borderColor: "var(--border)",
            background: "var(--card)",
          }}
        >
          <Image
            src={logo.src}
            width={160}
            height={64}
            alt={duplicate ? "" : `${logo.name} logo`}
            className="max-h-7 w-28 object-contain opacity-65 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 dark:invert"
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandCompany() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="border-b py-14 sm:py-16"
      style={{ borderColor: "var(--border)" }}
      aria-label="Trusted teams and studio metrics"
    >
      <div className="site-container">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="size-1.5 rounded-full"
              style={{ background: "var(--primary)" }}
              aria-hidden="true"
            />
            <span className="label-mono">Trusted by product teams worldwide</span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--muted-foreground)",
              outlineColor: "var(--ring)",
            }}
            aria-label={paused ? "Play logo marquee" : "Pause logo marquee"}
          >
            {paused ? (
              <>
                <Play className="size-3" aria-hidden="true" />
                Play
              </>
            ) : (
              <>
                <Pause className="size-3" aria-hidden="true" />
                Pause
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track" data-paused={paused ? "true" : "false"}>
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>

      <div className="site-container mt-10">
        <div
          className="grid grid-cols-2 divide-y rounded-2xl border sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in oklab, var(--card) 75%, transparent)",
          }}
        >
          {highlights.map((stat, idx) => (
            <div
              key={stat.label}
              className="px-5 py-4 text-center sm:px-6 sm:py-5 sm:text-left"
              style={{ borderColor: "var(--border)" }}
            >
              <p
                className="font-sans text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl"
                style={{
                  color: idx === 0 ? "var(--primary)" : "var(--foreground)",
                }}
              >
                {stat.value}
              </p>
              <p className="label-mono mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
