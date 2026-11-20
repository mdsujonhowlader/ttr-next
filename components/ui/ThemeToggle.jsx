"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function handleToggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      title="Toggle color theme"
      aria-label="Toggle color theme"
      className="flex size-10 cursor-pointer items-center justify-center rounded-lg border transition-colors duration-200 hover:bg-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{
        borderColor: "var(--border-strong)",
        background: "color-mix(in oklab, var(--card) 75%, transparent)",
        color: "var(--foreground)",
        outlineColor: "var(--ring)",
      }}
    >
      <Sun className="size-4 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  );
}
