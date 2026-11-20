"use client";

import { Plus } from "lucide-react";

export default function AccordionItem({ ques, index, isOpen, onToggle }) {
  return (
    <details
      className="faq-details group"
      open={isOpen}
      onToggle={(event) => onToggle(event.currentTarget.open)}
    >
      <summary className="flex w-full items-center gap-4 py-5 text-left transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2" style={{ outlineColor: "var(--ring)" }}>
        <span
          className="flex size-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 group-open:border-[var(--primary)] group-open:bg-[var(--primary)] group-open:text-[var(--primary-foreground)]"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--muted-foreground)",
          }}
          aria-hidden="true"
        >
          <Plus className="size-3.5 transition-transform duration-200 group-open:rotate-45" />
        </span>

        <span className="flex-1 font-sans text-base font-medium" style={{ color: "var(--foreground)" }}>
          {ques.question}
        </span>

        <span
          className="hidden font-mono text-xs tabular-nums sm:inline"
          style={{ color: "var(--primary)" }}
        >
          {String(index).padStart(2, "0")}
        </span>
      </summary>

      <div className="pb-5 pl-11 pr-2">
        <p
          className="max-w-[60ch] font-sans text-sm leading-relaxed text-pretty sm:text-[0.95rem]"
          style={{ color: "var(--muted-foreground)" }}
        >
          {ques.answer}
        </p>
      </div>
    </details>
  );
}
