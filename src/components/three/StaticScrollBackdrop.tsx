"use client";

import { useEffect, useRef } from "react";
import { readCurrentTheme, THEME_CHANGE_EVENT } from "@/lib/theme";

/**
 * Minimalist Studio Spotlight + Subtle Grain backdrop supporting Dark & Light modes.
 */
export function StaticScrollBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;

    const paintSpotlight = () => {
      rafId = 0;
      const el = spotlightRef.current;
      if (!el) return;

      const isLight = readCurrentTheme() === "light";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const p = reduced ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const spotX = 76 - Math.sin(p * Math.PI * 1.5) * 44;
      const spotY = 18 + p * 48;
      const secondaryX = 20 + Math.cos(p * Math.PI) * 32;
      const secondaryY = 78 - p * 30;

      if (isLight) {
        el.style.background = `radial-gradient(64% 54% at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.12) 38%, rgba(244, 247, 252, 0) 74%), radial-gradient(50% 46% at ${secondaryX.toFixed(1)}% ${secondaryY.toFixed(1)}%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.08) 38%, rgba(244, 247, 252, 0) 70%), linear-gradient(180deg, #F4F7FC 0%, #EEF4FD 50%, #F6F9FE 100%)`;
      } else {
        el.style.background = `radial-gradient(62% 52% at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.05) 38%, rgba(9, 13, 22, 0) 74%), radial-gradient(48% 44% at ${secondaryX.toFixed(1)}% ${secondaryY.toFixed(1)}%, rgba(56, 189, 248, 0.09) 0%, rgba(9, 13, 22, 0) 68%), linear-gradient(180deg, #090D16 0%, #0B1120 50%, #080C14 100%)`;
      }
    };

    const schedulePaint = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(paintSpotlight);
      }
    };

    paintSpotlight();
    window.addEventListener("scroll", schedulePaint, { passive: true });
    window.addEventListener(THEME_CHANGE_EVENT, paintSpotlight);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedulePaint);
      window.removeEventListener(THEME_CHANGE_EVENT, paintSpotlight);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-200"
        style={{
          background:
            "radial-gradient(62% 52% at 76% 18%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.05) 38%, rgba(9, 13, 22, 0) 74%), radial-gradient(48% 44% at 20% 78%, rgba(56, 189, 248, 0.09) 0%, rgba(9, 13, 22, 0) 68%), linear-gradient(180deg, #090D16 0%, #0B1120 50%, #080C14 100%)",
        }}
      />
      <div className="studio-grain absolute inset-0" />
    </div>
  );
}
