"use client";

export type DockSurface = "top" | "bottom";

export interface NavDockPayload {
  href: string;
  surface: DockSurface;
  dockX: number;
  dockY: number;
  dockWidth: number;
  dockHeight: number;
  spotX: number;
  navigate: () => void;
}

export interface NavMergePulsePayload {
  surface: DockSurface;
  spotX: number;
}

export const NAV_DOCK_EVENT = "affan-nav-dock";
export const NAV_MERGE_PULSE_EVENT = "affan-nav-merge-pulse";
export const MOBILE_CARD_VISIBILITY_EVENT = "affan-mobile-card-visibility";
export const DESKTOP_CARD_VISIBILITY_EVENT = "affan-desktop-card-visibility";

export function dispatchNavDock(payload: NavDockPayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<NavDockPayload>(NAV_DOCK_EVENT, { detail: payload }));
}

export function dispatchNavMergePulse(payload: NavMergePulsePayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<NavMergePulsePayload>(NAV_MERGE_PULSE_EVENT, { detail: payload }),
  );
}

export function dispatchMobileCardVisibility(hidden: boolean): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ hidden: boolean }>(MOBILE_CARD_VISIBILITY_EVENT, {
      detail: { hidden },
    }),
  );
}

export function dispatchDesktopCardVisibility(hidden: boolean): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ hidden: boolean }>(DESKTOP_CARD_VISIBILITY_EVENT, {
      detail: { hidden },
    }),
  );
}
