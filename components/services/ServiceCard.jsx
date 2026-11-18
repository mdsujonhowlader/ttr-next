import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { DefaultServiceIcon } from "@/utils/svg-util";

export default function ServiceCard({ title, shortdescription, iconUrl, id, index }) {
  return (
    <Link
      href={`/services/${id}`}
      className="group grid gap-4 border-b px-3 py-6 transition-colors sm:grid-cols-[48px_1fr_1.2fr_24px] sm:items-center"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs" style={{ color: "var(--primary)" }}>
          {String(index).padStart(2, "0")}
        </span>
        <span className="flex size-9 items-center justify-center border" style={{ borderColor: "var(--border)" }}>
          {iconUrl ? (
            <Image src={iconUrl} alt="" width={20} height={20} className="size-5 object-contain" />
          ) : (
            <DefaultServiceIcon />
          )}
        </span>
      </div>

      <h3 className="font-sans text-lg font-semibold tracking-tight" style={{ color: "var(--foreground)" }}>
        {title}
      </h3>

      <p className="font-mono text-xs leading-6" style={{ color: "var(--muted-foreground)" }}>
        {shortdescription}
      </p>

      <ArrowUpRight
        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        style={{ color: "var(--primary)" }}
      />
    </Link>
  );
}
