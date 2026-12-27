"use client";

export interface NavDockPayload {
  href: string;
  dockX: number;
  dockY: number;
  dockWidth: number;
  dockHeight: number;
  spotX: number;
  navigate: () => void;
}

export interface NavMergePulsePayload {
  spotX: number;
}

export const NAV_DOCK_EVENT = "affan-nav-dock";
export const NAV_MERGE_PULSE_EVENT = "affan-nav-merge-pulse";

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
