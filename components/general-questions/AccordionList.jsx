"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import AccordionItem from "@/components/general-questions/AccordionItem";
import SectionHeading from "@/components/site/SectionHeading";

export default function AccordionList({ question = [] }) {
  const [openIds, setOpenIds] = useState(() =>
    question.length > 0 ? new Set([question[0].id]) : new Set()
  );

  const allExpanded =
    question.length > 0 && question.every((item) => openIds.has(item.id));

  function handleItemToggle(id, isOpen) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  async function toggleAll() {
    const shouldCollapse = allExpanded;
    if ("scheduler" in window && "yield" in window.scheduler) {
      await window.scheduler.yield();
    } else {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    if (shouldCollapse) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(question.map((item) => item.id)));
    }
  }

  return (
    <section className="section-block cv-auto-section border-b-0" aria-labelledby="faq-heading">
      <div className="site-container grid gap-10 md:grid-cols-[0.88fr_1.32fr] md:items-start lg:gap-12">
        <div className="md:sticky md:top-24">
          <SectionHeading
            id="faq-heading"
            eyebrow="08 / FAQ"
            title="Frequently asked questions."
            description="Straight answers about how we scope, price, build, and support software engagements."
          />

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {question.length > 0 ? (
              <button
                type="button"
                onClick={toggleAll}
                aria-expanded={allExpanded}
                className="btn-ghost text-xs"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            ) : null}

            <Link href="/contacts" className="btn-brand text-xs">
              Ask a custom question
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className="rounded-2xl border px-5 sm:px-7"
          style={{
            borderColor: "var(--border)",
            background: "var(--card)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          {question.length > 0 ? (
            question.map((item, index) => (
              <AccordionItem
                key={item.id}
                ques={item}
                index={index + 1}
                isOpen={openIds.has(item.id)}
                onToggle={(nextOpen) => handleItemToggle(item.id, nextOpen)}
              />
            ))
          ) : (
            <p className="section-subtitle py-8">No questions yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
