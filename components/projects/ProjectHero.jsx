"use client";

import PageHero from "@/components/site/PageHero";
import StatStrip from "@/components/site/StatStrip";

export default function ProjectHero({ totalProjects, totalCategories }) {
  return (
    <PageHero
      eyebrow="02 / Selected work"
      title={
        <>
          Products built
          <br />
          <span className="banded-text">to be used.</span>
        </>
      }
      description="A curated portfolio of digital products, web applications, and scalable platforms crafted for ambitious teams."
    >
      <StatStrip
        className="mt-12 max-w-2xl sm:grid-cols-2"
        stats={[
          { value: String(totalProjects).padStart(2, "0"), label: "Published case studies" },
          { value: String(totalCategories).padStart(2, "0"), label: "Product categories" },
        ]}
      />
    </PageHero>
  );
}
