"use client";

import PageHero from "@/components/site/PageHero";
import { BookOpen } from "lucide-react";

export default function BlogHeroSection() {
  return (
    <PageHero
      eyebrow="03 / Field notes"
      title={
        <>
          Notes from
          <br />
          <span className="banded-text">the workshop.</span>
        </>
      }
      description="Architecture breakdowns, design-system deep dives, and practical engineering insights written while we build."
    >
      <div
        className="mt-10 inline-flex items-center gap-3 rounded-full border px-4 py-2 font-mono text-xs"
        style={{
          borderColor: "var(--border-strong)",
          background: "color-mix(in oklab, var(--card) 85%, transparent)",
        }}
      >
        <span className="blink-soft size-2 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
        <BookOpen className="size-3.5" style={{ color: "var(--primary)" }} aria-hidden="true" />
        <span style={{ color: "var(--foreground)" }}>Publishing engineering &amp; growth notes</span>
      </div>
    </PageHero>
  );
}
