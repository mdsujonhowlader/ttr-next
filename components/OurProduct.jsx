"use client";

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import SectionHeading from "@/components/site/SectionHeading";
import ourproducts from "@/utils/ourproducts";

export default function OurProduct() {
  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="02 / Selected work"
          title="Products we're proud of"
          description="A look at the platforms and experiences we've designed, built and scaled for real businesses."
        />

        <TabGroup className="mt-10 grid gap-6 lg:grid-cols-[220px_1fr]">
          <TabList className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {ourproducts.map(({ icon, name }, i) => (
              <Tab
                key={name}
                className="flex shrink-0 items-center gap-2 border px-4 py-3 font-mono text-xs whitespace-nowrap transition-colors data-selected:border-[var(--primary)] data-selected:text-[var(--primary)]"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="text-[10px]" style={{ color: "var(--primary)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {icon}
                {name}
              </Tab>
            ))}
          </TabList>

          <TabPanels className="border p-4 sm:p-5" style={{ borderColor: "var(--border)" }}>
            {ourproducts.map(({ name, contents, des }) => (
              <TabPanel key={name}>
                <div className="grid gap-4 sm:grid-cols-2">
                  {contents.map((content) => (
                    <article key={content.id} className="border" style={{ borderColor: "var(--border)" }}>
                      <div className="relative aspect-video overflow-hidden" style={{ background: "var(--muted)" }}>
                        <Image
                          src={content.src}
                          alt={content.contentName || name}
                          fill
                          className="object-cover transition duration-500 hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-sans text-base font-semibold" style={{ color: "var(--foreground)" }}>
                          {content.contentName}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] leading-5" style={{ color: "var(--muted-foreground)" }}>
                          {des}
                        </p>
                        <Link
                          href="/projects"
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs"
                          style={{ color: "var(--primary)" }}
                        >
                          View case study
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
      </div>
    </section>
  );
}
