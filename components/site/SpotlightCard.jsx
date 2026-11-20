"use client";

import { cn } from "@/lib/utils";

export default function SpotlightCard({
  as: Component = "div",
  className,
  children,
  style,
  ...props
}) {
  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <Component
      onPointerMove={handlePointerMove}
      className={cn("spotlight-card", className)}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}
