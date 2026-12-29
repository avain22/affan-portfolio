"use client";

import { useEffect, useRef, useState } from "react";
import { useThemeMode } from "@/lib/theme";

/**
 * Ultra-lightweight desktop custom cursor using direct GPU `translate3d` + `opacity` ONLY.
 * - Zero Framer Motion spring loops, zero `borderColor` repaints
 * - Stops its single rAF loop automatically as soon as the pointer settles (0% idle CPU)
 */
export function CustomCursor() {
  const theme = useThemeMode();
  const isLight = theme === "light";
  const [enabled, setEnabled] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const sync = () => setEnabled(!reduced.matches && finePointer.matches);
    sync();

    reduced.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let interactive = false;
    let lastTarget: EventTarget | null = null;
    let rafId = 0;

    const applyVisualState = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (ring) {
        const scale = interactive ? 1.48 : 1;
        ring.style.opacity = visible ? (interactive ? "0.9" : "0.58") : "0";
        ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0px) translate(-50%, -50%) scale(${scale})`;
      }
      if (dot) {
        const scale = interactive ? 0.55 : 1;
        dot.style.opacity = visible ? "0.95" : "0";
        dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0px) translate(-50%, -50%) scale(${scale})`;
      }
    };

    const tick = () => {
      rafId = 0;
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;
      applyVisualState();

      if (Math.abs(targetX - ringX) > 0.3 || Math.abs(targetY - ringY) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = targetX;
        ringY = targetY;
        applyVisualState();
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
      }

      if (event.target !== lastTarget) {
        lastTarget = event.target;
        const el = event.target as HTMLElement | null;
        interactive = Boolean(
          el?.closest(
            'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]',
          ),
        );
      }

      schedule();
    };

    const handleLeave = () => {
      visible = false;
      lastTarget = null;
      applyVisualState();
    };

    const handleEnter = () => {
      visible = true;
      applyVisualState();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      <div
        ref={ringRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className={
          isLight
            ? "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#2563EB]/75 bg-[#3B82F6]/10 transition-opacity duration-150"
            : "fixed top-0 left-0 h-7 w-7 rounded-full border border-[#38BDF8]/65 bg-[#38BDF8]/8 transition-opacity duration-150"
        }
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, willChange: "transform, opacity" }}
        className={
          isLight
            ? "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB]"
            : "fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#93C5FD]"
        }
      />
    </div>
  );
}
