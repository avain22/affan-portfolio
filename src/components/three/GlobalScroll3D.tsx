"use client";

import { useEffect } from "react";
import { StaticScrollBackdrop } from "./StaticScrollBackdrop";
import { TravelingCardStage } from "./TravelingCardStage";
import { MobileCardTransitionOverlay } from "./MobileCardTransitionOverlay";

/**
 * Single passive scroll flag (`html[data-scrolling="true"]`) shared across the entire app.
 * Automatically pauses decorative CSS keyframe loops (mini-demos & idle glares) while scrolling
 * so 100% of browser compositor budget goes to silky 60-120fps scrolling, then resumes cleanly.
 */
function ScrollPauseSync() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    let active = false;
    let timer: number | null = null;

    const onScroll = () => {
      if (!active) {
        active = true;
        root.dataset.scrolling = "true";
      }
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        active = false;
        root.dataset.scrolling = "false";
      }, 150);
    };

    root.dataset.scrolling = "false";
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer !== null) window.clearTimeout(timer);
      root.dataset.scrolling = "false";
    };
  }, []);

  return null;
}

/**
 * Renders:
 * - Zero-JS static Studio Spotlight backdrop (`z-0`)
 * - Global scroll pause flag (0 React re-renders)
 * - On-demand Desktop (`lg+`) Navbar-Merge transition overlay (0% CPU when idle/scrolling)
 * - On-demand Mobile (`< lg`) Bottom-Dock transition overlay (0% CPU when idle/scrolling)
 */
export function GlobalScroll3D() {
  return (
    <>
      <StaticScrollBackdrop />
      <ScrollPauseSync />
      <TravelingCardStage />
      <MobileCardTransitionOverlay />
    </>
  );
}
