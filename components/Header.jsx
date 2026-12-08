"use client";

import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { ArrowUpRight, Command, Menu, Sparkles, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";

import { DEFAULT_SITE_SETTINGS } from "@/lib/site-defaults";
import { cn } from "@/lib/utils";
import Image from "next/image";
import ThemeToggle from "./ui/ThemeToggle";

const CommandPalette = dynamic(
  () => import("@/components/site/CommandPalette"),
  { ssr: false }
);

const menu = [
  { title: "Home", link: "/" },
  { title: "Services", link: "/services" },
  { title: "Projects", link: "/projects" },
  { title: "Blogs", link: "/blogs" },
  { title: "About", link: "/about" },
  { title: "Contact", link: "/contacts" },
];

function BrandMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeOpacity="0.45"
      />
      <path
        d="M7 8.5h10M12 8.5v7.5"
        stroke="var(--primary)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="15.5" r="1.5" fill="var(--field-crest)" />
    </svg>
  );
}

function isRouteActive(pathname, link) {
  if (link === "/") return pathname === "/";
  return pathname === link || pathname.startsWith(`${link}/`);
}

export default function Header({ settings = DEFAULT_SITE_SETTINGS }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const bar = settings?.announcementBar || DEFAULT_SITE_SETTINGS.announcementBar;
  const bookingUrl = settings?.bookingUrl || DEFAULT_SITE_SETTINGS.bookingUrl;

  return (
    <>
      {bar.enabled && (
        <div
          className="border-b"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in oklab, var(--muted) 55%, var(--background))",
          }}
        >
          <div className="site-container flex min-h-9 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 py-1.5 text-center font-mono text-[0.7rem] sm:text-xs">
            {bar.badge && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider"
                style={{
                  background: "color-mix(in oklab, var(--primary) 14%, transparent)",
                  color: "var(--primary)",
                }}
              >
                <Sparkles className="size-2.5" aria-hidden="true" />
                {bar.badge}
              </span>
            )}
            <span className="hidden sm:inline" style={{ color: "var(--muted-foreground)" }}>
              {bar.text}
            </span>
            <span className="sm:hidden" style={{ color: "var(--muted-foreground)" }}>
              {bar.mobileText || bar.text}
            </span>
            {bar.ctaLabel && (
              <Link
                href={bar.ctaHref || "/blogs"}
                className="inline-flex items-center gap-1 font-medium underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                style={{ color: "var(--foreground)" }}
              >
                {bar.ctaLabel}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}

      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{
          borderColor: "var(--border)",
          background: "color-mix(in oklab, var(--background) 82%, transparent)",
        }}
      >
        <div className="site-container flex min-h-16 items-center justify-between gap-2 py-2.5 sm:gap-4">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-2.5"
            style={{ outlineColor: "var(--ring)" }}
            aria-label="The Tech Resolver home"
          >
            <span
              className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border transition-colors duration-200 group-hover:border-[var(--primary)]"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--card)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {settings?.headerLogo ? (
                <Image
                  src={settings.headerLogo}
                  alt={settings.siteName || "Logo"}
                  width={24}
                  height={24}
                  className="size-6 object-contain"
                />
              ) : (
                <BrandMark />
              )}
            </span>
            <span
              className="font-sans text-sm font-semibold tracking-tight whitespace-nowrap sm:text-[0.95rem]"
              style={{ color: "var(--foreground)" }}
            >
              the<span style={{ color: "var(--primary)" }}>tech</span>resolver
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 rounded-full border p-1 md:flex lg:gap-1"
            style={{
              borderColor: "var(--border)",
              background: "color-mix(in oklab, var(--card) 75%, transparent)",
            }}
            aria-label="Primary"
          >
            {menu.map((item) => {
              const active = isRouteActive(pathname, item.link);
              return (
                <Link
                  key={item.title}
                  href={item.link}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 lg:px-3.5 lg:text-sm",
                    active
                      ? "bg-[var(--muted)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  )}
                  style={{ outlineColor: "var(--ring)" }}
                >
                  {active ? (
                    <span
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ background: "var(--primary)" }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("ttr:open-command-palette"))
              }
              aria-label="Open command palette (Ctrl+K or Command+K)"
              title="Command palette (⌘K)"
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] sm:px-3"
              style={{
                borderColor: "var(--border-strong)",
                background: "color-mix(in oklab, var(--card) 75%, transparent)",
                color: "var(--muted-foreground)",
              }}
            >
              <Command className="size-3.5 shrink-0" style={{ color: "var(--primary)" }} aria-hidden="true" />
              <kbd
                className="hidden rounded border px-1.5 py-0.5 text-[0.65rem] sm:inline-block"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--muted)",
                }}
              >
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand hidden shrink-0 px-3.5 py-2 text-xs whitespace-nowrap md:inline-flex lg:px-4 lg:py-2.5 lg:text-sm"
            >
              Start a project
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex size-10 shrink-0 items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)] md:hidden"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--foreground)",
              }}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Transition show={open} as={Fragment}>
          <Dialog onClose={setOpen} className="relative z-50 md:hidden">
            <TransitionChild
              as={Fragment}
              enter="transition-opacity duration-200"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black/65 backdrop-blur-sm" />
            </TransitionChild>

            <div className="fixed inset-0 flex justify-end">
              <TransitionChild
                as={Fragment}
                enter="transition-transform duration-250 ease-out"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transition-transform duration-150 ease-in"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <DialogPanel
                  className="flex h-dvh w-full max-w-xs flex-col overflow-y-auto border-l p-6"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--background)",
                  }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="label-mono">Navigation</span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="flex size-10 items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)]"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--foreground)",
                      }}
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                    {menu.map((item) => {
                      const active = isRouteActive(pathname, item.link);
                      return (
                        <Link
                          key={item.title}
                          href={item.link}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3.5 py-3 font-sans text-base font-medium transition-colors",
                            active
                              ? "bg-[var(--muted)] text-[var(--foreground)]"
                              : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                          )}
                        >
                          <span>{item.title}</span>
                          {active ? (
                            <span
                              className="size-2 rounded-full"
                              style={{ background: "var(--primary)" }}
                              aria-hidden="true"
                            />
                          ) : null}
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="mt-auto space-y-3 pt-8">
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand w-full"
                    >
                      Start a project
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </Dialog>
        </Transition>
      </header>
      <CommandPalette />
    </>
  );
}
