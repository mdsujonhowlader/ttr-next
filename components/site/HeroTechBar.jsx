import Image from "next/image";

const categories = [
  "SaaS",
  "AI products",
  "Chat systems",
  "E-commerce",
  "Fintech",
  "Marketplaces",
  "Developer tools",
];

const stack = [
  { name: "JavaScript", src: "/tools/javascript.svg" },
  { name: "TypeScript", src: "/tools/typescript-plain.svg" },
  { name: "React", src: "/tools/React.svg" },
  { name: "Next.js", src: "/tools/nextJs.svg", className: "invert dark:invert-0" },
  {
    name: "Node.js",
    src: "/tools/nodejs.svg",
  },
  {
    name: "Go",
    src: "/tools/Go_light.svg",
    darkSrc: "/tools/Go_dark.svg",
  },
  { name: "PostgreSQL", src: "/tools/postgresql-original.svg" },
  { name: "MongoDB", src: "/tools/mongodb-original.svg" },
  { name: "Docker", src: "/tools/docker-original.svg" },
  { name: "AWS", src: "/tools/amazonwebservices-plain.svg" },
];

function StackLogo({ tech }) {
  if (tech.darkSrc) {
    return (
      <span className="relative flex size-4 shrink-0 items-center justify-center">
        <Image
          src={tech.src}
          alt=""
          width={16}
          height={16}
          className="size-4 object-contain opacity-80 transition-opacity group-hover:opacity-100 dark:hidden"
        />
        <Image
          src={tech.darkSrc}
          alt=""
          width={16}
          height={16}
          className="hidden size-4 object-contain opacity-80 transition-opacity group-hover:opacity-100 dark:block"
        />
      </span>
    );
  }

  return (
    <Image
      src={tech.src}
      alt=""
      width={16}
      height={16}
      className={`size-4 shrink-0 object-contain opacity-80 transition-opacity group-hover:opacity-100 ${tech.className || ""}`}
    />
  );
}

export default function HeroTechBar() {
  return (
    <div
      className="relative border-t"
      style={{
        borderColor: "var(--border)",
        background: "color-mix(in srgb, var(--background) 72%, transparent)",
      }}
    >
      <div className="site-container">
        <div
          className="flex h-8 items-center gap-4 overflow-hidden border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="label-mono flex w-[116px] shrink-0 items-center gap-2 text-[10px] whitespace-nowrap">
            <span className="size-1.5 shrink-0" style={{ background: "var(--primary)" }} />
            Building for
          </span>

          <div className="no-scrollbar flex min-w-0 items-center gap-3 overflow-x-auto">
            {categories.map((category, index) => (
              <span
                key={category}
                className="flex shrink-0 items-center gap-3 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap uppercase"
                style={{ color: "var(--muted-foreground)" }}
              >
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="size-[3px] shrink-0"
                    style={{ background: "var(--border)" }}
                  />
                ) : null}
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="flex h-10 items-center gap-4 overflow-hidden">
          <span className="label-mono w-[116px] shrink-0 text-[10px] whitespace-nowrap">Stack</span>

          <div className="no-scrollbar flex min-w-0 items-center gap-5 overflow-x-auto">
            {stack.map((tech) => (
              <span
                key={tech.name}
                className="group flex shrink-0 items-center gap-2"
                title={tech.name}
              >
                <StackLogo tech={tech} />
                <span
                  className="font-mono text-[11px] whitespace-nowrap transition-colors group-hover:text-[var(--foreground)]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {tech.name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
