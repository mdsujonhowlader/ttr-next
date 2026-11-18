"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SectionHeading from "@/components/site/SectionHeading";

const client = [
  {
    id: 1,
    name: "John Anderson",
    designation: "CEO",
    company: "BrightWave Solutions",
    src: "/review/jhon.jpg",
    reviewDes:
      "Working with The Tech Resolver has been an outstanding experience. Their team is highly professional and always delivers projects on time.",
  },
  {
    id: 2,
    name: "Maria Lopez",
    designation: "Marketing Director",
    company: "GreenLeaf Enterprises",
    src: "/review/icon.webp",
    reviewDes:
      "They created a modern, fast-loading website that significantly enhanced our online presence. Their support is excellent.",
  },
  {
    id: 3,
    name: "David Kim",
    designation: "CTO",
    company: "NextGen Innovations",
    src: "/review/david.jpg",
    reviewDes:
      "Prompt communication, reliability, and exceptional service are what make The Tech Resolver stand out. Quality exceeded our expectations.",
  },
  {
    id: 4,
    name: "Samantha Patel",
    designation: "Head of Digital",
    company: "UrbanX Corp",
    src: "/review/samanta.jpg",
    reviewDes:
      "Choosing them for our campaign and website development was the right decision. Delivered on time and within budget.",
  },
];

export default function ReviewSection() {
  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="03 / Client stories"
          title="What our clients say"
          description="Real feedback from the teams we've built with — before you start your next project."
        />

        <Swiper
          slidesPerView={1}
          spaceBetween={16}
          loop
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          modules={[Autoplay]}
          className="mt-10 w-full"
        >
          {client.map((person) => (
            <SwiperSlide key={person.id} className="h-auto">
              <figure className="flex h-full flex-col border p-5" style={{ borderColor: "var(--border)" }}>
                <div className="flex gap-1" style={{ color: "var(--field-mid)" }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3 fill-current" />
                  ))}
                </div>
                <blockquote
                  className="mt-5 flex-1 font-mono text-xs leading-6"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  “{person.reviewDes}”
                </blockquote>
                <figcaption
                  className="mt-6 flex items-center gap-3 border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Image
                    src={person.src}
                    alt={person.name}
                    width={36}
                    height={36}
                    className="size-9 border object-cover"
                    style={{ borderColor: "var(--border)" }}
                  />
                  <div>
                    <p className="font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
                      {person.name}
                    </p>
                    <p className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>
                      {person.designation} · {person.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
