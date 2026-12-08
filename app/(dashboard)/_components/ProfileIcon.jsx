"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { ExternalLink, Settings, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import LogoutAdminButton from "./LogoutAdminButton";

export default function ProfileIcon() {
  return (
    <Popover className="relative">
      <PopoverButton
        aria-label="Account menu"
        className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          borderColor: "var(--border-strong)",
          outlineColor: "var(--ring)",
        }}
      >
        <Image
          src="/icons/user-1.jpg"
          alt="Admin profile"
          width={40}
          height={40}
          className="size-10 object-cover"
        />
      </PopoverButton>
      <PopoverPanel
        anchor="bottom end"
        className="z-50 mt-2 flex w-52 flex-col rounded-xl border p-1.5 shadow-2xl"
        style={{
          background: "var(--popover)",
          borderColor: "var(--border-strong)",
          color: "var(--popover-foreground)",
        }}
      >
        {({ close }) => (
          <>
            <Link
              href="/dashboard/account"
              onClick={() => close()}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)]"
            >
              <ShieldCheck className="size-4" style={{ color: "var(--primary)" }} aria-hidden="true" />
              <span>Account & Security</span>
            </Link>
            <Link
              href="/dashboard/settings"
              onClick={() => close()}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)]"
            >
              <Settings className="size-4" style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
              <span>Site Settings</span>
            </Link>
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => close()}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)] sm:hidden"
            >
              <ExternalLink className="size-4" style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
              <span>View Live Site</span>
            </Link>
            <div
              className="my-1 border-t"
              style={{ borderColor: "var(--border)" }}
            />
            <LogoutAdminButton />
          </>
        )}
      </PopoverPanel>
    </Popover>
  );
}
