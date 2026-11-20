"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SpotlightCard from "@/components/site/SpotlightCard";
import { DefaultServiceIcon } from "@/utils/svg-util";

export default function ServiceCard({
  title,
  shortdescription,
  iconUrl,
  id,
  index,
}) {
  const number = String(index).padStart(2, "0");
  const prefersReducedMotion = useReducedMotion();
  const [iconFailed, setIconFailed] = useState(false);

  const cardInner = (
    <SpotlightCard tilt className="group flex h-full min-h-[268px] flex-col p-6 sm:p-7">
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 group-hover:border-[var(--primary)]"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--muted)",
            }}
          >
            {iconUrl && !iconFailed ? (
              <Image
                src={iconUrl}
                alt=""
                width={26}
                height={26}
                onError={() => setIconFailed(true)}
                className="size-6 object-contain"
              />
            ) : (
              <DefaultServiceIcon />
            )}
          </span>
          <div>
            <p className="label-mono">Service</p>
            <p
              className="mt-0.5 font-mono text-xs font-medium tabular-nums"
              style={{ color: "var(--primary)" }}
            >
              /{number}
            </p>
          </div>
        </div>

        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--muted-foreground)",
          }}
        >
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <div className="relative mt-8 flex-1">
        <h3
          className="max-w-[26ch] font-sans text-xl leading-snug font-semibold tracking-tight text-balance transition-colors duration-200 group-hover:text-[var(--primary)] sm:text-[1.375rem]"
          style={{ color: "var(--foreground)" }}
        >
          {title}
        </h3>
        <p
          className="mt-3 max-w-[48ch] font-sans text-sm leading-relaxed text-pretty sm:text-[0.95rem]"
          style={{ color: "var(--muted-foreground)" }}
        >
          {shortdescription}
        </p>
      </div>

      <div
        className="relative mt-8 flex items-center justify-between gap-4 border-t pt-4"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="font-sans text-xs font-medium" style={{ color: "var(--foreground)" }}>
          Explore capability
        </span>
        <span className="label-mono">End-to-end delivery</span>
      </div>
    </SpotlightCard>
  );

  return (
    <motion.div
      className="h-full"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index - 1, 4) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/services/${id}`}
        className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ outlineColor: "var(--ring)" }}
      >
        {cardInner}
      </Link>
    </motion.div>
  );
}
