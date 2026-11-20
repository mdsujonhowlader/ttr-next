import Image from "next/image";

const stack = [
  { name: "TypeScript", src: "/tools/typescript-plain.svg" },
  { name: "React", src: "/tools/React.svg" },
  { name: "Next.js", src: "/tools/nextJs.svg", className: "dark:invert" },
  { name: "Node.js", src: "/tools/nodejs.svg" },
  { name: "Go", src: "/tools/Go_light.svg", darkSrc: "/tools/Go_dark.svg" },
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
          className="size-4 object-contain opacity-85 transition-opacity group-hover:opacity-100 dark:hidden"
        />
        <Image
          src={tech.darkSrc}
          alt=""
          width={16}
          height={16}
          className="hidden size-4 object-contain opacity-85 transition-opacity group-hover:opacity-100 dark:block"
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
      className={`size-4 shrink-0 object-contain opacity-85 transition-opacity group-hover:opacity-100 ${tech.className || ""}`}
    />
  );
}

export default function HeroTechBar() {
  return (
    <div
      className="relative border-t"
      style={{
        borderColor: "var(--border)",
        background: "color-mix(in oklab, var(--card) 65%, transparent)",
      }}
    >
      <div className="site-container flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
        <span className="label-mono flex shrink-0 items-center gap-2">
          <span
            className="size-1.5 rounded-full"
            style={{ background: "var(--primary)" }}
            aria-hidden="true"
          />
          Core stack
        </span>

        <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-5 overflow-x-auto py-0.5">
          {stack.map((tech) => (
            <span
              key={tech.name}
              className="group flex shrink-0 items-center gap-2"
            >
              <StackLogo tech={tech} />
              <span
                className="font-mono text-xs whitespace-nowrap transition-colors group-hover:text-[var(--foreground)]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {tech.name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
