"use client";

import ThemeToggle from "@/components/ui/ThemeToggle";
import {
  ExternalLink,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ProfileIcon from "./ProfileIcon";
import { useSidebar } from "./SidebarContext";

function formatBreadcrumb(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length <= 1) return "Overview";
  return parts
    .slice(1)
    .filter((segment) => !/^[a-f0-9]{24}$/i.test(segment))
    .map((segment) =>
      segment
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    )
    .join(" / ");
}

export default function HeaderDashboard() {
  const { open, setOpen, setMobileOpen } = useSidebar();
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-3 border-b px-4 backdrop-blur-md sm:px-6"
      style={{
        background: "color-mix(in oklab, var(--background) 84%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile drawer toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)] md:hidden"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--foreground)",
          }}
        >
          <Menu className="size-4" aria-hidden="true" />
        </button>

        {/* Desktop sidebar collapse toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          className="hidden size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)] md:flex"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--foreground)",
          }}
        >
          {open ? (
            <PanelLeftClose className="size-4" aria-hidden="true" />
          ) : (
            <PanelLeftOpen className="size-4" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0">
          <span className="label-mono block text-[0.65rem]">Admin Console</span>
          <p
            className="truncate text-sm font-medium"
            style={{ color: "var(--foreground)" }}
          >
            {formatBreadcrumb(pathname)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost hidden h-10 px-3 text-xs sm:inline-flex"
        >
          <span>View site</span>
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </Link>
        <ThemeToggle />
        <ProfileIcon />
      </div>
    </header>
  );
}
