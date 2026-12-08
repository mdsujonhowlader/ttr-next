"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SectionHeading from "@/components/site/SectionHeading";
import SpotlightCard from "@/components/site/SpotlightCard";

const clients = [
  {
    id: 1,
    name: "John Anderson",
    designation: "CEO",
    company: "BrightWave Solutions",
    src: "/review/jhon.jpg",
    reviewDes:
      "Working with The Tech Resolver has been an outstanding experience. Their team is highly professional, communicates clearly, and consistently delivers ahead of schedule.",
  },
  {
    id: 2,
    name: "Maria Lopez",
    designation: "Marketing Director",
    company: "GreenLeaf Enterprises",
    src: "/review/icon.webp",
    reviewDes:
      "They engineered a modern, sub-second website that significantly elevated our online presence and conversion rate. Their ongoing support is genuinely best-in-class.",
  },
  {
    id: 3,
    name: "David Kim",
    designation: "CTO",
    company: "NextGen Innovations",
    src: "/review/david.jpg",
    reviewDes:
      "Prompt communication, architectural rigor, and reliability are what make The Tech Resolver stand out. The engineering quality exceeded every expectation.",
  },
  {
    id: 4,
    name: "Samantha Patel",
    designation: "Head of Digital",
    company: "UrbanX Corp",
    src: "/review/samanta.jpg",
    reviewDes:
      "Choosing them for our growth campaign and platform rebuild was the right decision. Delivered on time, within budget, and with measurable lift from week one.",
  },
];

export default function ReviewSection({ reviews = null }) {
  const items =
    Array.isArray(reviews) && reviews.length > 0 ? reviews : clients;
  const swiperRef = useRef(null);
  const [paused, setPaused] = useState(false);

  function toggleAutoplay() {
    const instance = swiperRef.current;
    if (!instance?.autoplay) return;
    if (paused) {
      instance.autoplay.start();
      setPaused(false);
    } else {
      instance.autoplay.stop();
      setPaused(true);
    }
  }

  return (
    <section className="section-block cv-auto-section">
      <div className="site-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="05 / Client stories"
            title="Trusted by founders & engineering leaders."
            description="Verified feedback from the product teams we've partnered with from first commit to scale."
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={paused ? "Play testimonials carousel" : "Pause testimonials carousel"}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border px-3 font-mono text-xs transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--muted-foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              {paused ? (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                color: "var(--foreground)",
                outlineColor: "var(--ring)",
              }}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1}
          spaceBetween={20}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          modules={[Autoplay]}
          className="mt-12 w-full"
        >
          {items.map((person) => (
            <SwiperSlide key={person.id} className="h-auto">
              <SpotlightCard as="figure" className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <div
                    className="flex gap-1"
                    style={{ color: "var(--field-mid)" }}
                    aria-label={`${person.rating || 5} out of 5 stars`}
                  >
                    {Array.from({ length: person.rating || 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote
                    className="size-5 opacity-30"
                    style={{ color: "var(--primary)" }}
                    aria-hidden="true"
                  />
                </div>

                <blockquote
                  className="mt-5 flex-1 font-sans text-[0.95rem] leading-relaxed text-pretty"
                  style={{ color: "var(--foreground)" }}
                >
                  “{person.reviewDes}”
                </blockquote>

                <figcaption
                  className="mt-6 flex items-center gap-3.5 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Image
                    src={person.src}
                    alt={person.name}
                    width={40}
                    height={40}
                    className="size-10 rounded-full border object-cover"
                    style={{ borderColor: "var(--border-strong)" }}
                  />
                  <div className="min-w-0">
                    <p
                      className="truncate font-sans text-sm font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      {person.name}
                    </p>
                    <p
                      className="truncate font-mono text-[0.7rem]"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {person.designation} · {person.company}
                    </p>
                  </div>
                </figcaption>
              </SpotlightCard>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
