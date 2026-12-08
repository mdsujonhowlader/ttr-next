"use client";

import gsap from "gsap";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const logos = [
  { name: "GMG", src: "/company/gmg.png" },
  { name: "Omnigo", src: "/company/omnigo.png" },
  { name: "SmarterServices", src: "/company/smarterservices.png" },
  { name: "GMG", src: "/company/gmg.png" },
  { name: "Omnigo", src: "/company/omnigo.png" },
  { name: "SmarterServices", src: "/company/smarterservices.png" },
];

const highlights = [
  { numeric: 40, suffix: "+", label: "Enterprise systems shipped" },
  { numeric: 98, suffix: "%", label: "Client retention rate" },
  { numeric: 12, suffix: "", label: "Senior software engineers" },
  { prefix: "< ", numeric: 24, suffix: "h", label: "Engineering response SLA" },
];

function LogoRow({ items, duplicate = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
      aria-hidden={duplicate || undefined}
    >
      {items.map((logo, i) => (
        <div
          key={`${logo.name}-${i}`}
          className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border px-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:w-44"
          style={{
            borderColor: "var(--border)",
            background: "var(--card)",
          }}
        >
          <Image
            src={logo.src || logo.logo}
            width={160}
            height={64}
            alt={duplicate ? "" : `${logo.name} logo`}
            loading={duplicate ? "lazy" : undefined}
            fetchPriority={duplicate ? "low" : undefined}
            className="max-h-7 w-28 object-contain opacity-65 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 dark:invert"
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandCompany({ companies = null, stats = null }) {
  const baseLogos =
    Array.isArray(companies) && companies.length > 0
      ? companies.map((c) => ({ name: c.name, src: c.logo }))
      : logos;
  const marqueeItems =
    baseLogos.length < 6 ? [...baseLogos, ...baseLogos] : baseLogos;
  const statItems =
    Array.isArray(stats) && stats.length > 0 ? stats : highlights;
  const [paused, setPaused] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const container = statsRef.current;
    if (!container || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animated = false;
    const nodes = container.querySelectorAll("[data-counter-target]");

    const io = new IntersectionObserver(
      (entries) => {
        if (animated) return;
        if (entries.some((e) => e.isIntersecting)) {
          animated = true;
          nodes.forEach((node) => {
            const target = Number(node.getAttribute("data-counter-target") || 0);
            const prefix = node.getAttribute("data-counter-prefix") || "";
            const suffix = node.getAttribute("data-counter-suffix") || "";
            const state = { val: 0 };
            gsap.to(state, {
              val: target,
              duration: 1.4,
              ease: "power3.out",
              onUpdate: () => {
                node.textContent = `${prefix}${Math.round(state.val)}${suffix}`;
              },
            });
          });
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(container);
    return () => io.disconnect();
  }, []);

  return (
    <section
      className="border-b py-14 sm:py-16"
      style={{ borderColor: "var(--border)" }}
      aria-label="Trusted enterprise teams and company metrics"
    >
      <div className="site-container">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="size-1.5 rounded-full"
              style={{ background: "var(--primary)" }}
              aria-hidden="true"
            />
            <span className="label-mono">Trusted by enterprise &amp; product teams worldwide</span>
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
          <LogoRow items={marqueeItems} />
          <LogoRow items={marqueeItems} duplicate />
        </div>
      </div>

      <div className="site-container mt-10">
        <div
          ref={statsRef}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border sm:grid-cols-4"
          style={{
            borderColor: "var(--border)",
            background: "var(--border)",
          }}
        >
          {statItems.map((stat, idx) => (
            <div
              key={stat.label}
              className="px-4 py-4 text-center sm:px-6 sm:py-5 sm:text-left"
              style={{
                background: "var(--card)",
              }}
            >
              <p
                data-counter-target={stat.numeric}
                data-counter-prefix={stat.prefix || ""}
                data-counter-suffix={stat.suffix || ""}
                className="font-sans text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl"
                style={{
                  color: idx === 0 ? "var(--primary)" : "var(--foreground)",
                }}
              >
                {`${stat.prefix || ""}${stat.numeric}${stat.suffix || ""}`}
              </p>
              <p className="label-mono mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
