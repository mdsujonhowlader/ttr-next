"use client";

import { cn } from "@/lib/utils";

export default function SpotlightCard({
  as: Component = "div",
  className,
  children,
  style,
  tilt = false,
  ...props
}) {
  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (tilt && rect.width > 0 && rect.height > 0) {
      const rx = (((y - rect.height / 2) / rect.height) * -3.5).toFixed(2);
      const ry = (((x - rect.width / 2) / rect.width) * 3.5).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    }
  }

  function handlePointerLeave(event) {
    if (!tilt) return;
    event.currentTarget.style.transform = "";
  }

  return (
    <Component
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("spotlight-card", className)}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}
