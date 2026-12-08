"use client";

import SectionHeading from "@/components/site/SectionHeading";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const DELIVERABLES = [
  {
    id: "web-platforms",
    category: "Web Software",
    title: "Custom Business Websites & Portals",
    outcome: "Turn visitors into customers with fast, trustworthy digital experiences.",
    image: "/products/billing.webp",
    href: "/services",
  },
  {
    id: "operations-erp",
    category: "Operations",
    title: "Scheduling, Inventory & ERP Systems",
    outcome: "Replace scattered spreadsheets with one reliable platform for your whole team.",
    image: "/products/stock-management.webp",
    href: "/projects",
  },
  {
    id: "mobile-apps",
    category: "Mobile & Cloud",
    title: "Customer-Ready Mobile & Web Apps",
    outcome: "Smooth, responsive apps your customers can use anywhere, anytime.",
    image: "/products/scheduling.webp",
    href: "/services",
  },
  {
    id: "ai-automation",
    category: "AI & Automation",
    title: "Smart Workflows & Practical AI Tools",
    outcome: "Automate repetitive admin work, forms, and reporting to save hours every week.",
    image: "/products/form-builder.webp",
    href: "/services",
  },
  {
    id: "workforce",
    category: "Team Platforms",
    title: "Hiring, HR & Job Management Portals",
    outcome: "Streamline onboarding, task tracking, and team collaboration in one place.",
    image: "/products/job-manager.webp",
    href: "/projects",
  },
  {
    id: "digital-growth",
    category: "Growth",
    title: "SEO, Performance & Digital Marketing",
    outcome: "Get found on Google and convert more traffic with measurable growth campaigns.",
    image: "/digitalmarketing.jpg",
    href: "/digitalmarketing",
  },
];

export default function WhatWeDeliverCarousel({ projects = [] }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const rafRef = useRef(0);

  // Merge any live DB projects with images at the front, falling back cleanly to curated deliverables
  const slides =
    Array.isArray(projects) && projects.filter((p) => p.projectImage).length >= 3
      ? projects
          .filter((p) => p.projectImage)
          .slice(0, 6)
          .map((p) => ({
            id: p.id || p.slug,
            category: p.category || "Case Study",
            title: p.projectName,
            outcome: p.projectShortDesc,
            image: p.projectImage,
            href: `/projects/${p.slug}`,
          }))
      : DELIVERABLES;

  const scrollToSlide = useCallback(
    (index, announce = true) => {
      const track = trackRef.current;
      if (!track) return;
      const safeIndex = (index + slides.length) % slides.length;
      const card = track.children[safeIndex];
      if (!card) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(safeIndex);
      if (announce) {
        setAnnouncement(`Slide ${safeIndex + 1} of ${slides.length}: ${slides[safeIndex].title}`);
      }
    },
    [slides]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function syncActive() {
      const cards = Array.from(track.children);
      if (!cards.length) return;
      const scrollLeft = track.scrollLeft;
      let nearest = 0;
      let minDist = Infinity;
      cards.forEach((el, idx) => {
        const dist = Math.abs(el.offsetLeft - track.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          nearest = idx;
        }
      });
      setActiveIndex(nearest);
    }

    function onScroll() {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(syncActive);
    }

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [slides.length]);

  return (
    <section
      className="section-block cv-auto-section"
      aria-roledescription="carousel"
      aria-label="What we deliver"
    >
      <div className="site-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="02 / What we deliver"
            title="Real software solutions built for everyday business."
            description="Hover any card to expand the preview, or browse through the websites, apps, and business systems we deliver for clients."
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous slide"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--foreground)",
                outlineColor: "var(--ring)",
                touchAction: "manipulation",
              }}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next slide"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--foreground)",
                outlineColor: "var(--ring)",
                touchAction: "manipulation",
              }}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontally scrollable snap carousel with full-card hover-expanding images */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Deliverable slides"
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{
            overscrollBehaviorX: "contain",
            touchAction: "manipulation",
          }}
        >
          {slides.map((item, idx) => (
            <Link
              key={item.id}
              href={item.href}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${slides.length}: ${item.title}`}
              className="group relative flex h-[400px] w-[85vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-3xl border transition-all duration-500 hover:border-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-[430px] sm:w-[340px] lg:w-[370px]"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                boxShadow: "var(--shadow-card)",
                outlineColor: "var(--ring)",
              }}
            >
              {/* Image starts cleanly framed and expands to fill the entire card on hover */}
              <div className="absolute inset-4 overflow-hidden rounded-2xl transition-all duration-500 ease-out group-hover:inset-0 group-hover:rounded-3xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 85vw, 370px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(9, 9, 11, 0.94) 0%, rgba(9, 9, 11, 0.58) 48%, rgba(9, 9, 11, 0.14) 100%)",
                  }}
                />
              </div>

              {/* Card content */}
              <div className="relative z-10 flex flex-col gap-3 p-6 sm:p-7">
                <span className="inline-flex w-fit items-center rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[0.68rem] font-medium tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                  {item.category}
                </span>
                <h3 className="font-sans text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="line-clamp-2 font-sans text-sm leading-relaxed text-zinc-200">
                  {item.outcome}
                </p>
                <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 transition-transform duration-300 group-hover:translate-x-1">
                  Explore solution
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Accessible slide markers (width + color change for active indicator) */}
        <nav
          aria-label="Choose a deliverable slide"
          className="mt-4 flex items-center justify-center gap-2"
        >
          {slides.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className="flex h-6 cursor-pointer items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ outlineColor: "var(--ring)", touchAction: "manipulation" }}
              >
                <span
                  className="block h-2 rounded-full transition-all duration-300"
                  style={{
                    width: isCurrent ? "24px" : "8px",
                    background: isCurrent
                      ? "var(--primary)"
                      : "var(--border-strong)",
                  }}
                />
              </button>
            );
          })}
        </nav>

        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
