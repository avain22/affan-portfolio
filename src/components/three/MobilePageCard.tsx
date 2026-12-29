"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { resolveCardFace, type DynamicCardFace } from "@/content/cardDeck";
import type { Locale } from "@/i18n/config";
import { withBasePath } from "@/lib/utils";
import { MOBILE_CARD_VISIBILITY_EVENT } from "@/lib/navTransition";

interface MobilePageCardProps {
  sectionId: string;
  locale: Locale;
  featured?: boolean;
  className?: string;
}

interface MobileCardSurfaceProps {
  face: DynamicCardFace;
  featured?: boolean;
  locale?: Locale;
  glareRef?: RefObject<HTMLDivElement | null>;
  interactive?: boolean;
}

// Single shared passive scroll detector for all mobile 3D cards (0% scroll contention)
const mobileScrollListeners = new Set<(scrolling: boolean) => void>();
let mobileScrollActive = false;
let mobileScrollIdleTimer: number | null = null;
let mobileScrollAttached = false;

function handleSharedMobileScroll() {
  if (!mobileScrollActive) {
    mobileScrollActive = true;
    mobileScrollListeners.forEach((cb) => cb(true));
  }
  if (mobileScrollIdleTimer !== null) {
    window.clearTimeout(mobileScrollIdleTimer);
  }
  mobileScrollIdleTimer = window.setTimeout(() => {
    mobileScrollIdleTimer = null;
    mobileScrollActive = false;
    mobileScrollListeners.forEach((cb) => cb(false));
  }, 180);
}

function subscribeMobileScroll(cb: (scrolling: boolean) => void): () => void {
  mobileScrollListeners.add(cb);
  if (!mobileScrollAttached && typeof window !== "undefined") {
    mobileScrollAttached = true;
    window.addEventListener("scroll", handleSharedMobileScroll, { passive: true });
  }
  return () => {
    mobileScrollListeners.delete(cb);
    if (mobileScrollListeners.size === 0 && mobileScrollAttached && typeof window !== "undefined") {
      mobileScrollAttached = false;
      window.removeEventListener("scroll", handleSharedMobileScroll);
      if (mobileScrollIdleTimer !== null) {
        window.clearTimeout(mobileScrollIdleTimer);
        mobileScrollIdleTimer = null;
      }
      mobileScrollActive = false;
    }
  };
}

function applyTiltDOM(
  el: HTMLDivElement | null,
  rx: number,
  ry: number,
  scale: number,
  immediate: boolean,
) {
  if (!el) return;
  el.style.transition = immediate
    ? "transform 75ms ease-out"
    : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)";
  el.style.transform = `rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`;
}

function applyGlareDOM(glare: HTMLDivElement | null, shiftPct: number | null) {
  if (!glare) return;
  if (shiftPct === null) {
    glare.style.animation = "";
    glare.style.transform = "";
    glare.style.opacity = "";
  } else {
    glare.style.animation = "none";
    glare.style.transform = `translate3d(${shiftPct.toFixed(1)}%, 0px, 0px)`;
    glare.style.opacity = "0.72";
  }
}

export function MobileCompactCardSurface({
  face,
  featured = false,
  locale = "en",
  glareRef,
  interactive = false,
}: MobileCardSurfaceProps) {
  const isPortraitTall = featured && face.variant === "portrait";

  const renderBody = () => {
    switch (face.variant) {
      case "portrait":
        if (isPortraitTall) {
          return (
            <div className="my-2 flex flex-1 flex-col justify-between">
              <div className="relative h-[182px] w-full overflow-hidden rounded-[8px] border border-[#0F172A]/25 bg-[#090D16] shadow-[0_10px_20px_rgba(2,6,23,0.32)]">
                <Image
                  src={withBasePath(profile.profileImage)}
                  alt={`${profile.fullName} portrait`}
                  fill
                  priority
                  sizes="240px"
                  className="scale-[1.1] object-cover object-[50%_42%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090D16]/85 to-transparent" />
                {face.statusBadge && (
                  <span className="font-mono-tech absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-[4px] border border-[#38BDF8]/55 bg-[#090D16]/94 px-2 py-0.5 text-[8.5px] font-bold tracking-[0.12em] text-[#E0F2FE]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    {face.statusBadge}
                  </span>
                )}
              </div>

              <div className="mt-2.5">
                <p className="signature-ink font-display text-[22px] leading-tight font-bold tracking-tight">
                  {face.headline}
                </p>
                <p className="signature-muted mt-0.5 text-[11px] leading-snug">
                  {face.subline}
                </p>
              </div>
            </div>
          );
        }

        return (
          <div className="my-2.5 grid grid-cols-[92px_minmax(0,1fr)] items-center gap-3">
            <div className="relative h-[112px] w-[92px] overflow-hidden rounded-[7px] border border-[#0F172A]/22 bg-[#090D16] shadow-[0_8px_16px_rgba(2,6,23,0.28)]">
              <Image
                src={withBasePath(profile.profileImage)}
                alt={`${profile.fullName} portrait`}
                fill
                priority
                sizes="92px"
                className="scale-[1.12] object-cover object-[50%_44%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090D16]/80 to-transparent" />
            </div>

            <div className="min-w-0">
              <p className="signature-ink font-display text-2xl leading-tight font-bold tracking-tight">
                {face.headline}
              </p>
              <p className="signature-muted mt-1 text-xs leading-relaxed">
                {face.subline}
              </p>
              {face.statusBadge && (
                <span className="signature-badge font-mono-tech mt-2 inline-flex items-center gap-1.5 rounded-[4px] px-2 py-0.5 text-[9px] font-bold tracking-[0.12em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  {face.statusBadge}
                </span>
              )}
            </div>
          </div>
        );

      case "bento":
        return (
          <div className="my-2.5 space-y-2">
            <div>
              <p className="signature-ink font-display text-lg leading-tight font-bold">
                {face.headline}
              </p>
              <p className="signature-muted mt-0.5 text-[10.5px] leading-snug">
                {face.subline}
              </p>
            </div>
            {face.bentoTiles && face.bentoTiles.length > 0 && (
              <div className="grid grid-cols-2 gap-1.5">
                {face.bentoTiles.slice(0, 4).map((tile) => (
                  <div
                    key={tile.label}
                    className="signature-tile rounded-[6px] px-2 py-1.5"
                  >
                    <p className="signature-accent font-mono-tech truncate text-[8px] font-bold tracking-[0.08em] uppercase">
                      {tile.label}
                    </p>
                    <p className="signature-ink mt-0.5 truncate text-[11px] font-bold">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {face.quoteText && (
              <div className="rounded-[6px] border-l-[3px] border-[#2563EB] bg-[#0B1324] px-2.5 py-1.5 text-[10px] leading-relaxed text-[#E2E8F0] italic">
                &ldquo;{face.quoteText}&rdquo;
              </div>
            )}
          </div>
        );

      case "terminal":
        return (
          <div className="my-2.5 space-y-2">
            <div className="overflow-hidden rounded-[7px] border border-[#38BDF8]/30 bg-[#080F1E] px-2.5 py-2 font-mono-tech text-[9.5px] leading-relaxed text-[#E2E8F0]">
              <p className="mb-1 truncate text-[8.5px] font-bold text-[#38BDF8]">
                {face.terminalTitle ?? "code.alg"}
              </p>
              {(face.terminalLines ?? face.highlights).slice(0, 3).map((line) => (
                <p key={line} className="truncate">
                  <span className="text-[#38BDF8]">› </span>
                  {line}
                </p>
              ))}
            </div>

            {face.terminalRows && face.terminalRows.length > 0 && (
              <div className="grid grid-cols-2 gap-1.5">
                {face.terminalRows.slice(0, 2).map((row) => (
                  <div
                    key={row.label}
                    className="signature-tile rounded-[6px] px-2 py-1.5"
                  >
                    <p className="signature-ink truncate text-[10.5px] font-bold">
                      {row.label}
                    </p>
                    <p
                      className={
                        row.tone === "emerald"
                          ? "font-mono-tech text-[8.5px] font-bold text-emerald-600 dark:text-emerald-400"
                          : "signature-accent font-mono-tech text-[8.5px] font-bold"
                      }
                    >
                      {row.badge}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case "matrix":
        return (
          <div className="my-2.5 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="signature-ink font-display text-lg leading-tight font-bold">
                {face.headline}
              </p>
            </div>
            {face.matrixChips && face.matrixChips.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {face.matrixChips.slice(0, 6).map((chip) => (
                  <span
                    key={chip}
                    className="signature-badge font-mono-tech rounded-[4px] px-2 py-0.5 text-[9.5px] font-semibold"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {face.matrixMeters && face.matrixMeters.length > 0 && (
              <div className="signature-tile space-y-1.5 rounded-[6px] px-2.5 py-2">
                {face.matrixMeters.slice(0, 3).map((meter) => (
                  <div
                    key={meter.label}
                    className="signature-ink flex items-center justify-between gap-2 text-[10.5px] font-semibold"
                  >
                    <span className="truncate">{meter.label}</span>
                    <span className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3, 4].map((seg) => (
                        <span
                          key={seg}
                          className={
                            seg <= meter.level
                              ? "h-1.5 w-3 rounded-[2px] bg-gradient-to-r from-[#1D4ED8] to-[#38BDF8]"
                              : "h-1.5 w-3 rounded-[2px] bg-[#64748B]/25"
                          }
                        />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case "timeline":
        return (
          <div className="my-2 space-y-2">
            <p className="signature-ink font-display text-lg leading-tight font-bold">
              {face.headline}
            </p>
            <div className="relative ml-1.5 space-y-2 border-l-2 border-[#2563EB] pl-3">
              {(face.timelineNodes ?? []).slice(0, 3).map((node) => (
                <div key={`${node.period}-${node.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -left-[1.08rem] h-2 w-2 rotate-45 rounded-[2px] border border-white bg-[#2563EB]"
                  />
                  <p className="signature-accent font-mono-tech text-[8.5px] font-bold tracking-[0.14em] uppercase">
                    {node.period}
                  </p>
                  <p className="signature-ink truncate text-[11.5px] font-bold">
                    {node.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case "pass":
        return (
          <div className="my-2.5 grid grid-cols-[56px_minmax(0,1fr)] items-center gap-2.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-[7px] border border-[#2563EB] bg-[#09101E]">
              <span className="font-display text-2xl font-bold text-white">
                A<span className="text-[#38BDF8]">.</span>
              </span>
            </div>
            <div className="min-w-0 space-y-1.5">
              {(face.channelRows ?? []).slice(0, 3).map((ch) => (
                <div
                  key={ch.label}
                  className="font-mono-tech flex items-center justify-between gap-2 rounded-[5px] bg-[#0B1324] px-2.5 py-1 text-[9.5px] text-[#F1F5F9]"
                >
                  <span className="font-semibold text-[#38BDF8]">{ch.label}</span>
                  <span className="truncate">{ch.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  const flipHint = locale === "id" ? "TAP BALIK ↻" : "TAP FLIP ↻";

  return (
    <div
      data-signature-card="true"
      className={`signature-card-surface relative flex w-full flex-col justify-between overflow-hidden rounded-[10px] py-3.5 pr-4 pl-8 ${
        isPortraitTall ? "h-[364px] sm:h-[388px]" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="signature-card-foil pointer-events-none absolute inset-0"
      />

      {/* Dynamic holographic specular sheen (direct DOM ref transform, zero React re-renders) */}
      <div ref={glareRef} aria-hidden="true" className="mobile-holo-glare z-20" />

      <div
        aria-hidden="true"
        className="signature-card-spine absolute top-0 bottom-0 left-0 z-10 flex w-5 items-center justify-center"
      >
        <span className="font-mono-tech rotate-180 whitespace-nowrap text-[7px] font-bold tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
          AFFAN // TEL-U &apos;25
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <p className="signature-accent font-mono-tech truncate text-[9px] font-bold tracking-[0.14em] uppercase">
          {face.eyebrow}
        </p>
        <span className="signature-badge font-mono-tech shrink-0 whitespace-nowrap rounded-[4px] px-2 py-0.5 text-[9px] font-bold tracking-[0.12em]">
          {face.step}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center">
        {renderBody()}
      </div>

      <div className="signature-divider relative z-10 flex items-center justify-between border-t pt-2 font-mono-tech text-[8.5px] font-bold tracking-[0.12em] uppercase">
        <span className="signature-accent truncate">{face.footerLeft}</span>
        <div className="flex shrink-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="signature-card-barcode h-2.5 w-8 opacity-85"
          />
          <span className="signature-ink">
            {interactive ? flipHint : face.footerRight}
          </span>
        </div>
      </div>
    </div>
  );
}

function MobileCardBackSurface({
  face,
  locale,
  featured,
}: {
  face: DynamicCardFace;
  locale: Locale;
  featured: boolean;
}) {
  const isPortraitTall = featured && face.variant === "portrait";

  return (
    <div
      style={{
        transform: "rotateY(180deg) translateZ(2px)",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[10px] border border-[#38BDF8]/55 bg-gradient-to-br from-[#0B1221] via-[#101E3B] to-[#172D5E] py-4 pr-4 pl-8 text-[#F4F7FC] shadow-[0_14px_28px_rgba(2,6,23,0.5)] ${
        isPortraitTall ? "h-[364px] sm:h-[388px]" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="signature-card-spine absolute top-0 bottom-0 left-0 z-10 flex w-5 items-center justify-center"
      >
        <span className="font-mono-tech rotate-180 whitespace-nowrap text-[7px] font-bold tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
          COLLECTOR // EDITION &apos;26
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] font-bold tracking-[0.14em] text-[#38BDF8] uppercase">
        <span>{locale === "id" ? "SISI BELAKANG // 3D" : "BACK // COLLECTOR"}</span>
        <span className="rounded-[4px] border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-2 py-0.5">
          180°
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/55 bg-[#38BDF8]/12">
          <span className="font-display text-3xl font-black text-white">
            A<span className="text-[#38BDF8]">.</span>
          </span>
        </div>
        <p className="font-display mt-2.5 text-base font-bold text-white">
          {profile.fullName}
        </p>
        <p className="font-mono-tech mt-0.5 text-[9.5px] tracking-[0.08em] text-[#93C5FD]">
          Telkom University · Informatics &apos;25
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-1.5 font-mono-tech text-[8.5px] font-bold">
          <span className="rounded-[4px] border border-[#38BDF8]/35 bg-[#38BDF8]/14 px-2 py-0.5 text-[#BAE6FD]">
            {locale === "id" ? "Juara 1 FORTRAN '26" : "1st FORTRAN '26"}
          </span>
          <span className="rounded-[4px] border border-[#38BDF8]/35 bg-[#38BDF8]/14 px-2 py-0.5 text-[#BAE6FD]">
            {locale === "id" ? "8 Proyek Selesai" : "8 Completed"}
          </span>
          <span className="rounded-[4px] border border-[#38BDF8]/35 bg-[#38BDF8]/14 px-2 py-0.5 text-[#BAE6FD]">
            5 Live Demos
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#38BDF8]/25 pt-2 font-mono-tech text-[8.5px] font-bold tracking-[0.12em] uppercase">
        <span className="text-[#38BDF8]">BANDUNG, ID</span>
        <span className="text-[#E2E8F0]">
          {locale === "id" ? "TAP KEMBALI ↻" : "TAP FRONT ↻"}
        </span>
      </div>
    </div>
  );
}

/**
 * Ultra-light Option 1 — Holographic 3D Floating Collector Card on Mobile (`< 1024px`).
 * - Zero React re-renders during scroll, gyroscope tilt, or touch drag (direct DOM ref transforms)
 * - Auto-pauses GPU animations when off-screen OR while actively scrolling (buttery 60–120fps scroll)
 * - Flattened 3-layer `preserve-3d` stack (Front + Cobalt Edge + 180° Collector Back)
 */
export function MobilePageCard({
  sectionId,
  locale,
  featured = false,
  className = "",
}: MobilePageCardProps) {
  const pathname = usePathname() || `/${locale}`;
  const face = resolveCardFace(sectionId, pathname, locale);
  const isPortraitTall = featured && face.variant === "portrait";

  const rootRef = useRef<HTMLDivElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);
  const glareLayerRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const dragRectRef = useRef<DOMRect | null>(null);
  const inViewRef = useRef(featured);
  const revealedRef = useRef(featured);
  const draggingRef = useRef(false);
  const flippedRef = useRef(false);

  const [hiddenDuringTransit, setHiddenDuringTransit] = useState(false);
  const [revealed, setRevealed] = useState(featured);
  const [flipped, setFlipped] = useState(false);

  // Sync visibility during Bottom Dock page transitions
  useEffect(() => {
    const handleVisibility = (event: Event) => {
      const hidden = (event as CustomEvent<{ hidden: boolean }>).detail?.hidden;
      setHiddenDuringTransit(Boolean(hidden));
    };

    window.addEventListener(MOBILE_CARD_VISIBILITY_EVENT, handleVisibility);
    return () =>
      window.removeEventListener(MOBILE_CARD_VISIBILITY_EVENT, handleVisibility);
  }, []);

  // Pause 3D idle animations during active vertical scroll (direct DOM attribute, 0 React re-renders)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    el.dataset.inview = featured ? "true" : "false";
    el.dataset.scrolling = "false";

    return subscribeMobileScroll((scrolling) => {
      if (rootRef.current) {
        rootRef.current.dataset.scrolling = scrolling ? "true" : "false";
      }
    });
  }, [featured]);

  // Track visibility (direct DOM attribute) + single one-time reveal
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        el.dataset.inview = entry.isIntersecting ? "true" : "false";

        if (entry.isIntersecting && !revealedRef.current) {
          revealedRef.current = true;
          setRevealed(true);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Passive Gyroscope 3D tilt (zero React state updates, deadzone-filtered, auto-paused on scroll)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("DeviceOrientationEvent" in window)) return;

    let rafId = 0;
    let lastRx = 0;
    let lastRy = 0;
    let pendingGamma = 0;
    let pendingBeta = 0;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (
        !inViewRef.current ||
        draggingRef.current ||
        flippedRef.current ||
        mobileScrollActive
      ) {
        return;
      }
      if (event.gamma === null || event.beta === null) return;

      pendingGamma = Math.max(-24, Math.min(24, event.gamma));
      pendingBeta = Math.max(-20, Math.min(20, event.beta - 42));

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!inViewRef.current || draggingRef.current || flippedRef.current || mobileScrollActive) {
          return;
        }
        const nextRy = pendingGamma * 0.36;
        const nextRx = -pendingBeta * 0.28;
        if (Math.abs(nextRy - lastRy) < 0.45 && Math.abs(nextRx - lastRx) < 0.45) {
          return;
        }
        lastRy = nextRy;
        lastRx = nextRx;
        applyTiltDOM(tiltLayerRef.current, nextRx, nextRy, 1, false);
        applyGlareDOM(glareLayerRef.current, pendingGamma * 1.25);
      });
    };

    window.addEventListener("deviceorientation", handleOrientation, {
      passive: true,
    });
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    dragRectRef.current = rootRef.current?.getBoundingClientRect() ?? null;
    draggingRef.current = true;
    if (rootRef.current) rootRef.current.dataset.dragging = "true";
    applyTiltDOM(tiltLayerRef.current, 0, 0, 0.97, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (start) {
      const dx = Math.abs(e.clientX - start.x);
      const dy = Math.abs(e.clientY - start.y);
      if (dx > 8 || dy > 8) {
        start.moved = true;
      }
    }

    if (!draggingRef.current && e.pointerType === "touch") return;
    const r = dragRectRef.current ?? rootRef.current?.getBoundingClientRect();
    if (!r || r.width <= 0 || r.height <= 0) return;

    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));

    draggingRef.current = true;
    if (rootRef.current) rootRef.current.dataset.dragging = "true";
    applyTiltDOM(tiltLayerRef.current, -ny * 12, nx * 16, 1.025, true);
    applyGlareDOM(glareLayerRef.current, nx * 44);
  };

  const resetPointer = () => {
    draggingRef.current = false;
    pointerStartRef.current = null;
    dragRectRef.current = null;
    if (rootRef.current) rootRef.current.dataset.dragging = "false";
    applyTiltDOM(tiltLayerRef.current, 0, 0, 1, false);
    applyGlareDOM(glareLayerRef.current, null);
  };

  const handlePointerUp = () => {
    const wasTap = pointerStartRef.current && !pointerStartRef.current.moved;
    resetPointer();
    if (wasTap) {
      const next = !flippedRef.current;
      flippedRef.current = next;
      setFlipped(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const next = !flippedRef.current;
      flippedRef.current = next;
      setFlipped(next);
    }
  };

  return (
    <div
      ref={rootRef}
      data-mobile-card-slot={sectionId}
      data-revealed={revealed ? "true" : "false"}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={
        locale === "id"
          ? `Kartu 3D interaktif ${face.headline}. Ketuk untuk membalik 180 derajat.`
          : `Interactive 3D card ${face.headline}. Tap to flip 180 degrees.`
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={resetPointer}
      onPointerLeave={resetPointer}
      onKeyDown={handleKeyDown}
      style={{
        opacity: hiddenDuringTransit ? 0 : undefined,
        touchAction: "pan-y",
        contain: "layout style",
      }}
      className={`mobile-card-reveal relative mx-auto cursor-pointer select-none focus:outline-none lg:hidden ${
        isPortraitTall
          ? "w-[258px] sm:w-[278px]"
          : "w-full max-w-[332px] sm:max-w-[360px]"
      } ${className}`}
    >
      {/* Vivid trailing blue-cyan ambient halo in BOTH Dark & Light modes */}
      <div
        aria-hidden="true"
        className="signature-card-halo pointer-events-none absolute -inset-6 rounded-full opacity-90"
      />

      {/* Single clean 3D perspective stage */}
      <div style={{ perspective: "1050px" }} className="relative w-full">
        {/* Layer 1: Pure GPU 3D idle floating sway */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="animate-mobile-float-3d relative w-full"
        >
          {/* Layer 2: Direct-DOM touch / gyroscope 3D tilt (zero React state re-renders) */}
          <div
            ref={tiltLayerRef}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full"
          >
            {/* Layer 3: Tap-to-Flip 180° two-sided collector card */}
            <div
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                transition: "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform",
              }}
              className="relative w-full"
            >
              {/* Physical 3D cobalt-cyan edge thickness */}
              <div aria-hidden="true" className="mobile-3d-edge" />

              {/* Front Face */}
              <div
                style={{
                  transform: "translateZ(2px)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                className="relative w-full"
              >
                <MobileCompactCardSurface
                  face={face}
                  featured={featured}
                  locale={locale}
                  glareRef={glareLayerRef}
                  interactive
                />
              </div>

              {/* Back Face (180° Collector Emblem) */}
              <MobileCardBackSurface
                face={face}
                locale={locale}
                featured={featured}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
