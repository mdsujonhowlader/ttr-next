"use client";

import { Plus } from "lucide-react";

export default function AccordionItem({ ques, onToggle, isOpen, index }) {
  return (
    <div className="border-b" style={{ borderColor: "var(--border)" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 py-5 text-left transition-colors hover:bg-[var(--muted)]"
      >
        <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>
          {String(index).padStart(2, "0")}
        </span>
        <span className="flex-1 font-sans text-sm font-medium sm:text-base" style={{ color: "var(--foreground)" }}>
          {ques.question}
        </span>
        <Plus
          className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
          style={{ color: isOpen ? "var(--primary)" : "var(--muted-foreground)" }}
        />
      </button>

      <div className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden pl-8">
          <p className="font-mono text-xs leading-6" style={{ color: "var(--muted-foreground)" }}>
            {ques.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
