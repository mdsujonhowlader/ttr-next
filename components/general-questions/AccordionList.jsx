"use client";

import { useState } from "react";

import AccordionItem from "@/components/general-questions/AccordionItem";
import SectionHeading from "@/components/site/SectionHeading";

export default function AccordionList({ question = [] }) {
  const [openAcc, setOpenAcc] = useState(null);

  const toggle = (id) => setOpenAcc(openAcc === id ? null : id);

  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="06 / FAQ"
          title="Frequently asked questions"
          description="A few things teams usually ask before we start working together."
        />

        <div className="mx-auto mt-10 max-w-3xl border-t" style={{ borderColor: "var(--border)" }}>
          {question.length > 0 ? (
            question.map((item, index) => (
              <AccordionItem
                key={item.id}
                onToggle={() => toggle(item.id)}
                ques={item}
                index={index + 1}
                isOpen={openAcc === item.id}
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
