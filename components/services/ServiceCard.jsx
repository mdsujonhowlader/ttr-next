"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { DefaultServiceIcon } from "@/utils/svg-util";

export default function ServiceCard({
  title,
  shortdescription,
  iconUrl,
  id,
  index,
}) {
  const number = String(index).padStart(2, "0");

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index - 1, 4) * 0.06,
        ease: "easeOut",
      }}
    >
      <Link
        href={`/services/${id}`}
        className="group relative flex h-full min-h-[250px] flex-col overflow-hidden border border-[var(--border)] p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[var(--muted)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none sm:p-6"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 58%)",
          }}
        />

        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-px w-12 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          style={{ background: "var(--primary)" }}
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center border border-[var(--border)] transition-colors duration-300 group-hover:border-[var(--primary)]">
              {iconUrl ? (
                <Image
                  src={iconUrl}
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 object-contain"
                />
              ) : (
                <DefaultServiceIcon />
              )}
            </span>
            <div>
              <p className="label-mono">Service</p>
              <p
                className="mt-0.5 font-mono text-[10px]"
                style={{ color: "var(--primary)" }}
              >
                /{number}
              </p>
            </div>
          </div>

          <span
            className="font-mono text-xs tabular-nums"
            style={{ color: "var(--muted-foreground)" }}
          >
            {number}
          </span>
        </div>

        <div className="relative mt-8 flex-1">
          <h3
            className="max-w-[24ch] font-sans text-xl leading-snug font-semibold tracking-tight sm:text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            {title}
          </h3>
          <p
            className="mt-3 max-w-md font-mono text-xs leading-6"
            style={{ color: "var(--muted-foreground)" }}
          >
            {shortdescription}
          </p>
        </div>

        <div
          className="relative mt-8 flex items-center justify-between gap-4 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <span className="label-mono">Explore service</span>
          <span
            className="flex size-8 shrink-0 items-center justify-center border transition-colors duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
            style={{ borderColor: "var(--border)", color: "var(--primary)" }}
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
