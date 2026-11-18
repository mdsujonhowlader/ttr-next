"use client";

import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useState } from "react";

import { cn } from "@/lib/utils";
import ThemeToggle from "./ui/ThemeToggle";

const menu = [
  { title: "Home", link: "/" },
  { title: "Services", link: "/services" },
  { title: "Projects", link: "/projects" },
  { title: "Blogs", link: "/blogs" },
  { title: "About", link: "/about" },
  { title: "Contact", link: "/contacts" },
];

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden="true">
      <path d="M2 2h20v20H2z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M2 7h20M2 12h20M2 17h20" stroke="var(--field-crest)" strokeWidth="2" />
      <path d="M2 12h20" stroke="var(--field-lit)" strokeWidth="2" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="site-container flex h-8 items-center justify-center gap-2 font-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
          <span className="blink-soft size-1.5" style={{ background: "var(--primary)" }} />
          <span>The Tech Resolver 2.0 — now building for the age of agents.</span>
          <Link href="/blogs" className="hidden underline underline-offset-2 sm:inline">
            Read the announcement
          </Link>
        </div>
      </div>

      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--background) 88%, transparent)" }}
      >
        <div className="site-container flex h-14 items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="The Tech Resolver home">
            <span className="flex size-8 items-center justify-center border" style={{ borderColor: "var(--border)", background: "var(--muted)" }}>
              <Mark />
            </span>
            <span className="font-mono text-sm font-medium tracking-tight" style={{ color: "var(--foreground)" }}>
              the<span style={{ color: "var(--primary)" }}>tech</span>resolver
            </span>
          </Link>

          <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {menu.map((item) => {
              const active = pathname === item.link;
              return (
                <Link
                  key={item.title}
                  href={item.link}
                  className={cn(
                    "px-2.5 py-1.5 font-sans text-sm transition-colors",
                    active ? "text-[var(--primary)]" : "hover:bg-[var(--muted)]"
                  )}
                  style={active ? undefined : { color: "var(--muted-foreground)" }}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <ThemeToggle />
            <a
              href="https://calendar.app.google/BuX1BTtuvSeTsbGN6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand hidden sm:inline-flex"
            >
              Start a project
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex size-8 items-center justify-center border md:hidden"
              style={{ borderColor: "var(--border)" }}
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>

        <Transition show={open} as={Fragment}>
          <Dialog onClose={setOpen} className="md:hidden">
            <TransitionChild as={Fragment} enter="transition-opacity duration-150" enterFrom="opacity-0" enterTo="opacity-100" leave="transition-opacity duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
              <div className="fixed inset-0 bg-black/60" />
            </TransitionChild>
            <div className="fixed inset-0 z-50 flex justify-end">
              <TransitionChild as={Fragment} enter="transition-transform duration-200" enterFrom="translate-x-full" enterTo="translate-x-0" leave="transition-transform duration-150" leaveFrom="translate-x-0" leaveTo="translate-x-full">
                <DialogPanel className="h-full w-full max-w-xs border-l p-5" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="label-mono">Menu</span>
                    <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex size-8 items-center justify-center border" style={{ borderColor: "var(--border)" }}>
                      <X className="size-4" />
                    </button>
                  </div>
                  <nav className="flex flex-col">
                    {menu.map((item) => (
                      <Link
                        key={item.title}
                        href={item.link}
                        onClick={() => setOpen(false)}
                        className="border-b py-3 font-mono text-sm"
                        style={{ borderColor: "var(--border)" }}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </nav>
                  <a href="https://calendar.app.google/BuX1BTtuvSeTsbGN6" target="_blank" rel="noopener noreferrer" className="btn-brand mt-8 w-full">
                    Start a project
                  </a>
                </DialogPanel>
              </TransitionChild>
            </div>
          </Dialog>
        </Transition>
      </header>
    </>
  );
}
