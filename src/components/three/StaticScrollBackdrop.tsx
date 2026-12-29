"use client";

import { useEffect, useRef } from "react";
import { useThemeMode } from "@/lib/theme";

/**
 * Minimalist Studio Spotlight + Subtle Grain backdrop supporting Dark & Light modes.
 * Visuals are 100% identical to the dynamic scroll spotlight, but implemented using
 * two pre-painted radial orb layers moved purely via GPU `translate3d` (0 full-screen repaints).
 */
export function StaticScrollBackdrop() {
  const theme = useThemeMode();
  const isLight = theme === "light";

  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    const refreshMaxScroll = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    const moveOrbs = () => {
      rafId = 0;
      const p = reduced ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Exact same trajectory as original spotX/spotY & secondaryX/secondaryY, using GPU translate3d
      const dx1 = -Math.sin(p * Math.PI * 1.5) * 44;
      const dy1 = p * 48;
      const dx2 = Math.cos(p * Math.PI) * 32 - 32;
      const dy2 = -p * 30;

      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate3d(${dx1.toFixed(2)}vw, ${dy1.toFixed(2)}vh, 0px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate3d(${dx2.toFixed(2)}vw, ${dy2.toFixed(2)}vh, 0px)`;
      }
    };

    const scheduleMove = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(moveOrbs);
      }
    };

    moveOrbs();
    window.addEventListener("scroll", scheduleMove, { passive: true });
    window.addEventListener("resize", refreshMaxScroll, { passive: true });

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(refreshMaxScroll)
        : null;
    ro?.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("scroll", scheduleMove);
      window.removeEventListener("resize", refreshMaxScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isLight
          ? "linear-gradient(180deg, #F4F7FC 0%, #EEF4FD 50%, #F6F9FE 100%)"
          : "linear-gradient(180deg, #090D16 0%, #0B1120 50%, #080C14 100%)",
      }}
    >
      {/* Pre-painted Primary Blue Spotlight Orb (moves via GPU translate3d only) */}
      <div
        ref={orb1Ref}
        style={{
          position: "absolute",
          top: "-36vh",
          left: "14vw",
          width: "124vw",
          height: "108vh",
          willChange: "transform",
          background: isLight
            ? "radial-gradient(50% 50% at 50% 50%, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.12) 48%, rgba(244, 247, 252, 0) 74%)"
            : "radial-gradient(50% 50% at 50% 50%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.05) 48%, rgba(9, 13, 22, 0) 74%)",
        }}
      />

      {/* Pre-painted Secondary Cyan Spotlight Orb (moves via GPU translate3d only) */}
      <div
        ref={orb2Ref}
        style={{
          position: "absolute",
          top: "34vh",
          left: "4vw",
          width: "96vw",
          height: "88vh",
          willChange: "transform",
          background: isLight
            ? "radial-gradient(50% 50% at 50% 50%, rgba(59, 130, 246, 0.16) 0%, rgba(56, 189, 248, 0.08) 48%, rgba(244, 247, 252, 0) 72%)"
            : "radial-gradient(50% 50% at 50% 50%, rgba(56, 189, 248, 0.09) 0%, rgba(9, 13, 22, 0) 70%)",
        }}
      />

      <div className="studio-grain absolute inset-0" />
    </div>
  );
}
