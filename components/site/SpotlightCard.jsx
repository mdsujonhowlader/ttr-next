"use client";

import { cn } from "@/lib/utils";
import { useRef } from "react";

export default function SpotlightCard({
  as: Component = "div",
  className,
  children,
  style,
  tilt = false,
  ...props
}) {
  const rectRef = useRef(null);
  const rafRef = useRef(0);

  function handlePointerEnter(event) {
    if (event.pointerType === "touch") return;
    rectRef.current = event.currentTarget.getBoundingClientRect();
  }

  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;
    const el = event.currentTarget;
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = rectRef.current || el.getBoundingClientRect();
      rectRef.current = rect;
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty("--mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--my", `${y.toFixed(1)}px`);

      if (tilt) {
        const rx = (((y - rect.height / 2) / rect.height) * -3.5).toFixed(2);
        const ry = (((x - rect.width / 2) / rect.width) * 3.5).toFixed(2);
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
      }
    });
  }

  function handlePointerLeave(event) {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    rectRef.current = null;
    if (!tilt) return;
    event.currentTarget.style.transform = "";
  }

  return (
    <Component
      onPointerEnter={handlePointerEnter}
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
