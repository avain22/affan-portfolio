"use client";

import { StaticScrollBackdrop } from "./StaticScrollBackdrop";
import { TravelingCardStage } from "./TravelingCardStage";

/**
 * Renders the Studio Spotlight + Subtle Grain backdrop (`z-0`) and the
 * single continuous 3D traveling card (`z-5` behind content when crossing,
 * `z-25` inside each section's dedicated empty 300px slot when parked).
 */
export function GlobalScroll3D() {
  return (
    <>
      <StaticScrollBackdrop />
      <TravelingCardStage />
    </>
  );
}
