import Image from "next/image";

const leftTiles = [
  { name: "TypeScript", src: "/tools/typescript-plain.svg" },
  { name: "Go", src: "/tools/Go_dark.svg" },
  { name: "PostgreSQL", src: "/tools/postgresql-original.svg" },
];

const rightTiles = [
  { name: "Next.js", src: "/tools/nextJs.svg" },
  { name: "JavaScript", src: "/tools/javascript.svg" },
  { name: "MongoDB", src: "/tools/mongodb-original.svg" },
];

function CategoryChip({ label, delay }) {
  return (
    <span className="hero-orbit-item block" style={{ "--orbit-delay": delay }}>
      <span
        className="inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap uppercase backdrop-blur-sm"
        style={{
          borderColor: "var(--border)",
          background: "color-mix(in srgb, var(--background) 78%, transparent)",
          color: "var(--muted-foreground)",
        }}
      >
        <span className="size-1" style={{ background: "var(--primary)" }} />
        {label}
      </span>
    </span>
  );
}

function LogoTile({ tech }) {
  return (
    <span className="relative" title={tech.name}>
      <span
        className="hero-tech-tile flex size-11 items-center justify-center border transition-colors duration-200"
        style={{
          boxShadow: "0 10px 30px rgb(0 0 0 / 0.28)",
        }}
      >
        <Image
          src={tech.src}
          alt=""
          width={26}
          height={26}
          className={`size-[26px] object-contain ${tech.className || ""}`}
        />
      </span>
    </span>
  );
}

function TileRail({ side, tiles }) {
  return (
    <div
      className={`pointer-events-auto absolute top-1/2 flex -translate-y-1/2 flex-col gap-3 ${
        side === "left"
          ? "left-4 items-start xl:left-6"
          : "right-4 items-end xl:right-6"
      }`}
    >
      {tiles.map((tech, index) => (
        <span
          key={tech.name}
          className={`hero-orbit-item block ${
            index % 2 === 1 ? (side === "left" ? "ml-3" : "mr-3") : ""
          }`}
          style={{ "--orbit-delay": `${index * 260 + (side === "left" ? 120 : 240)}ms` }}
        >
          <LogoTile tech={tech} />
        </span>
      ))}
    </div>
  );
}

export default function HeroOrbit() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
    >
      <div className="pointer-events-auto absolute top-[12%] left-4 xl:left-6">
        <CategoryChip label="SaaS" delay="0ms" />
      </div>
      <div className="pointer-events-auto absolute top-[12%] right-4 xl:right-6">
        <CategoryChip label="AI products" delay="180ms" />
      </div>

      <TileRail side="left" tiles={leftTiles} />
      <TileRail side="right" tiles={rightTiles} />

      <div className="pointer-events-auto absolute bottom-[16%] left-4 xl:left-6">
        <CategoryChip label="E-commerce" delay="420ms" />
      </div>
      <div className="pointer-events-auto absolute right-4 bottom-[16%] xl:right-6">
        <CategoryChip label="Chat systems" delay="600ms" />
      </div>
    </div>
  );
}
