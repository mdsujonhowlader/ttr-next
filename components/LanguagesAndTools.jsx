import Image from "next/image";

import SectionHeading from "@/components/site/SectionHeading";
import languagesAndTools from "@/utils/languageandtools";

export default function LanguagesAndTools() {
  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="04 / The stack"
          title="Languages & tools we work with"
          description="A pragmatic toolkit chosen for speed, reliability and long-term maintainability."
        />

        <div
          className="mt-10 grid grid-cols-2 border-t sm:grid-cols-3 lg:grid-cols-4"
          style={{ borderColor: "var(--border)" }}
        >
          {languagesAndTools.map((tool, i) => (
            <div
              key={tool.id}
              className="flex items-center gap-3 border-b border-r p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="font-mono text-[10px]" style={{ color: "var(--primary)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative size-6">
                <Image src={tool.imageSrc?.light || "/file.svg"} alt="" fill className="object-contain dark:hidden" />
                <Image src={tool.imageSrc?.dark || "/file.svg"} alt="" fill className="hidden object-contain dark:block" />
              </span>
              <span className="font-mono text-xs" style={{ color: "var(--foreground)" }}>
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
