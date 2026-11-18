import Image from "next/image";

const logos = [
  "/company/gmg.png",
  "/company/omnigo.png",
  "/company/smarterservices.png",
  "/company/omnigo.png",
  "/company/smarterservices.png",
  "/company/gmg.png",
  "/company/smarterservices.png",
];

function LogoRow({ duplicate = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={duplicate || undefined}
    >
      {logos.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className="flex h-14 w-36 shrink-0 items-center justify-center border px-4"
          style={{ borderColor: "var(--border)" }}
        >
          <Image
            src={src}
            width={400}
            height={200}
            alt="Client logo"
            className="max-h-8 w-28 object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 dark:invert"
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandCompany() {
  return (
    <section className="section-block">
      <div className="site-container">
        <div className="mb-8 flex items-center gap-2">
          <span className="size-1.5" style={{ background: "var(--primary)" }} />
          <span className="label-mono">Trusted by teams that ship</span>
        </div>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-loop-scroll will-change-transform">
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </section>
  );
}
