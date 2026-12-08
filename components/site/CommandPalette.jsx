"use client";

import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Copy,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import WhatsAppIcon from "./WhatsAppIcon";
import { useSiteSettings } from "./SiteSettingsContext";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/whatsapp";

export default function CommandPalette() {
  const settings = useSiteSettings();
  const bookingUrl =
    settings?.bookingUrl || "https://calendar.app.google/BuX1BTtuvSeTsbGN6";
  const contactEmail = settings?.contact?.email || "info@techresolver.com";
  const waDisplay = settings?.whatsapp?.displayNumber || WHATSAPP_DISPLAY;
  const waUrl = buildWhatsAppUrl(
    settings?.whatsapp?.defaultMessage,
    settings?.whatsapp?.number
  );

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const actions = useMemo(
    () => [
      {
        id: "home",
        group: "Navigation",
        label: "Go to Home",
        hint: "/",
        icon: Home,
        run: () => router.push("/"),
      },
      {
        id: "services",
        group: "Navigation",
        label: "Explore Services & Capabilities",
        hint: "/services",
        icon: Layers,
        run: () => router.push("/services"),
      },
      {
        id: "projects",
        group: "Navigation",
        label: "Browse Case Studies & Projects",
        hint: "/projects",
        icon: FolderGit2,
        run: () => router.push("/projects"),
      },
      {
        id: "blogs",
        group: "Navigation",
        label: "Read Field Notes & Engineering Blog",
        hint: "/blogs",
        icon: BookOpen,
        run: () => router.push("/blogs"),
      },
      {
        id: "growth",
        group: "Navigation",
        label: "Growth & Digital Marketing",
        hint: "/digitalmarketing",
        icon: TrendingUp,
        run: () => router.push("/digitalmarketing"),
      },
      {
        id: "about",
        group: "Navigation",
        label: "About The Tech Resolver & Leadership",
        hint: "/about",
        icon: Users,
        run: () => router.push("/about"),
      },
      {
        id: "contact",
        group: "Navigation",
        label: "Start a Project / Contact Brief",
        hint: "/contacts",
        icon: Sparkles,
        run: () => router.push("/contacts"),
      },
      {
        id: "book-call",
        group: "Quick Actions",
        label: "Book a 30-Minute Discovery Call",
        hint: "Google Calendar ↗",
        icon: Calendar,
        run: () => window.open(bookingUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "whatsapp-chat",
        group: "Quick Actions",
        label: `Chat on WhatsApp (${waDisplay})`,
        hint: "WhatsApp ↗",
        icon: WhatsAppIcon,
        run: () => window.open(waUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "copy-email",
        group: "Quick Actions",
        label: `Copy Company Email (${contactEmail})`,
        hint: "Clipboard",
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(contactEmail);
            toast.success(`Copied ${contactEmail}`);
          } catch {
            toast.error("Unable to copy email");
          }
        },
      },
      {
        id: "toggle-theme",
        group: "Quick Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "Appearance",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "email-direct",
        group: "Quick Actions",
        label: "Compose Direct Email",
        hint: "mailto:",
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${contactEmail}`;
        },
      },
    ],
    [router, resolvedTheme, setTheme, bookingUrl, contactEmail, waDisplay, waUrl]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    function onCustomOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("ttr:open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("ttr:open-command-palette", onCustomOpen);
    };
  }, []);

  function handleSelect(item) {
    if (!item) return;
    setOpen(false);
    setQuery("");
    item.run();
  }

  function handleListKeyDown(e) {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleSelect(filtered[activeIndex] || filtered[0]);
    }
  }

  return (
    <Transition
      show={open}
      as={Fragment}
      afterLeave={() => {
        setQuery("");
        setActiveIndex(0);
      }}
    >
      <Dialog onClose={setOpen} className="relative z-[80]">
        <TransitionChild
          as={Fragment}
          enter="transition-opacity duration-150 ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-100 ease-in"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto p-4 pt-[12vh] sm:p-6 sm:pt-[15vh]">
          <TransitionChild
            as={Fragment}
            enter="transition-all duration-200 ease-out"
            enterFrom="opacity-0 scale-95 translate-y-2"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="transition-all duration-150 ease-in"
            leaveFrom="opacity-100 scale-100 translate-y-0"
            leaveTo="opacity-0 scale-95 translate-y-2"
          >
            <DialogPanel
              className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border"
              style={{
                borderColor: "var(--border-strong)",
                background: "var(--popover)",
                boxShadow: "var(--shadow-elevated)",
              }}
            >
              <div
                className="flex items-center gap-3 border-b px-4 py-3.5"
                style={{ borderColor: "var(--border)" }}
              >
                <Search
                  className="size-4 shrink-0"
                  style={{ color: "var(--primary)" }}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleListKeyDown}
                  placeholder="Type a command or jump to any page..."
                  aria-label="Command palette search"
                  className="w-full bg-transparent font-sans text-sm outline-none"
                  style={{ color: "var(--foreground)" }}
                  autoFocus
                />
                <kbd
                  className="rounded border px-1.5 py-0.5 font-mono text-[0.65rem]"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--muted)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  ESC
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p
                    className="py-10 text-center font-sans text-sm"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    No matching commands found.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {filtered.map((item, idx) => {
                      const Icon = item.icon;
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(item)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors"
                          style={{
                            background: active
                              ? "color-mix(in oklab, var(--primary) 14%, var(--muted))"
                              : "transparent",
                            color: active
                              ? "var(--foreground)"
                              : "var(--muted-foreground)",
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className="flex size-8 shrink-0 items-center justify-center rounded-lg border"
                              style={{
                                borderColor: active
                                  ? "var(--primary)"
                                  : "var(--border)",
                                background: "var(--card)",
                                color: active
                                  ? "var(--primary)"
                                  : "var(--muted-foreground)",
                              }}
                            >
                              <Icon className="size-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p
                                className="truncate font-sans text-sm font-medium"
                                style={{ color: "var(--foreground)" }}
                              >
                                {item.label}
                              </p>
                              <p className="font-mono text-[0.65rem] uppercase tracking-wider">
                                {item.group}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs">
                            {item.hint}
                            <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div
                className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[0.68rem]"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in oklab, var(--muted) 55%, transparent)",
                  color: "var(--muted-foreground)",
                }}
              >
                <span>↑↓ to navigate · ↵ to select</span>
                <span style={{ color: "var(--primary)" }}>The Tech Resolver · Software Company</span>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
