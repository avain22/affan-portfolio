"use client";

import { StaticScrollBackdrop } from "./StaticScrollBackdrop";
import { TravelingCardStage } from "./TravelingCardStage";
import { MobileCardTransitionOverlay } from "./MobileCardTransitionOverlay";

/**
 * Renders:
 * - Studio Spotlight + Subtle Grain backdrop (`z-0`)
 * - Desktop (`lg+`) single continuous 3D traveling card with top Navbar-Merge transitions
 * - Mobile (`< lg`) pure-GPU Bottom-Dock card transition overlay (0% CPU when idle)
 */
export function GlobalScroll3D() {
  return (
    <>
      <StaticScrollBackdrop />
      <TravelingCardStage />
      <MobileCardTransitionOverlay />
    </>
  );
}
