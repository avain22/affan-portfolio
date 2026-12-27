"use client";

import { useEffect, useState } from "react";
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
  className?: string;
}

export function MobileCompactCardSurface({ face }: { face: DynamicCardFace }) {
  const renderBody = () => {
    switch (face.variant) {
      case "portrait":
        return (
          <div className="my-2.5 grid grid-cols-[100px_minmax(0,1fr)] items-center gap-3.5">
            <div className="relative h-[122px] w-[100px] overflow-hidden rounded-2xl border border-[#38BDF8]/36 bg-[#090D16]">
              <Image
                src={withBasePath(profile.profileImage)}
                alt={`${profile.fullName} portrait`}
                fill
                priority
                sizes="100px"
                className="scale-[1.12] object-cover object-[50%_44%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090D16]/80 to-transparent" />
            </div>

            <div className="min-w-0">
              <p className="font-display text-2xl leading-tight font-bold tracking-tight text-[#F3F6FC]">
                {face.headline}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                {face.subline}
              </p>
              {face.statusBadge && (
                <span className="font-mono-tech mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/38 bg-[#3B82F6]/16 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#93C5FD]">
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
            {face.bentoTiles && face.bentoTiles.length > 0 && (
              <div className="grid grid-cols-4 gap-1.5">
                {face.bentoTiles.slice(0, 4).map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-xl border border-[#3B82F6]/26 bg-[#090D16]/82 px-2 py-2 text-center"
                  >
                    <p className="font-mono-tech truncate text-[8px] tracking-[0.1em] text-[#38BDF8] uppercase">
                      {tile.label}
                    </p>
                    <p className="mt-1 truncate text-[11px] font-bold text-[#F3F6FC]">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {face.quoteText && (
              <div className="rounded-xl border-l-2 border-[#38BDF8] bg-[#101C34]/85 px-3 py-2 text-[11px] leading-relaxed text-[#E2E8F0] italic">
                &ldquo;{face.quoteText}&rdquo;
              </div>
            )}
          </div>
        );

      case "terminal":
        return (
          <div className="my-2.5 grid grid-cols-[1.15fr_0.85fr] gap-2.5">
            <div className="overflow-hidden rounded-xl border border-[#38BDF8]/28 bg-[#070B13] px-2.5 py-2 font-mono-tech text-[10px] leading-relaxed text-[#CBD5E1]">
              <p className="mb-1 truncate text-[9px] text-[#38BDF8]">
                {face.terminalTitle ?? "code.alg"}
              </p>
              {(face.terminalLines ?? face.highlights).slice(0, 3).map((line) => (
                <p key={line} className="truncate">
                  <span className="text-[#38BDF8]">› </span>
                  {line}
                </p>
              ))}
            </div>

            <div className="flex flex-col justify-center gap-1.5">
              {(face.terminalRows ?? []).slice(0, 2).map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-[#38BDF8]/22 bg-[#090D16]/85 px-2.5 py-1.5"
                >
                  <p className="truncate text-[11px] font-semibold text-[#F3F6FC]">
                    {row.label}
                  </p>
                  <p
                    className={
                      row.tone === "emerald"
                        ? "font-mono-tech text-[9px] font-semibold text-emerald-300"
                        : "font-mono-tech text-[9px] font-semibold text-[#93C5FD]"
                    }
                  >
                    {row.badge}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case "matrix":
        return (
          <div className="my-2.5 space-y-2.5">
            {face.matrixChips && face.matrixChips.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {face.matrixChips.slice(0, 6).map((chip) => (
                  <span
                    key={chip}
                    className="font-mono-tech rounded-lg border border-[#38BDF8]/28 bg-[#3B82F6]/16 px-2 py-0.5 text-[10px] font-medium text-[#F3F6FC]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {face.matrixMeters && face.matrixMeters.length > 0 && (
              <div className="space-y-1.5 rounded-xl border border-[#38BDF8]/18 bg-[#090D16]/78 px-3 py-2">
                {face.matrixMeters.slice(0, 2).map((meter) => (
                  <div
                    key={meter.label}
                    className="flex items-center justify-between gap-2 text-[11px] text-[#CBD5E1]"
                  >
                    <span className="truncate font-medium">{meter.label}</span>
                    <span className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3, 4].map((seg) => (
                        <span
                          key={seg}
                          className={
                            seg <= meter.level
                              ? "h-1.5 w-3.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]"
                              : "h-1.5 w-3.5 rounded-full bg-[#94A3B8]/20"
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
          <div className="relative my-2 ml-1.5 space-y-2 border-l-2 border-[#38BDF8]/45 pl-3.5">
            {(face.timelineNodes ?? []).slice(0, 3).map((node) => (
              <div key={`${node.period}-${node.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1 -left-[1.18rem] h-2 w-2 rounded-full border-2 border-[#090D16] bg-[#38BDF8]"
                />
                <p className="font-mono-tech text-[9px] tracking-[0.14em] text-[#38BDF8] uppercase">
                  {node.period}
                </p>
                <p className="truncate text-[12px] font-semibold text-[#F3F6FC]">
                  {node.title}
                </p>
              </div>
            ))}
          </div>
        );

      case "pass":
        return (
          <div className="my-2.5 grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/50 bg-gradient-to-br from-[#3B82F6]/30 via-[#0C1426] to-[#090D16]">
              <span className="font-display text-3xl font-bold text-[#F3F6FC]">
                A<span className="text-[#38BDF8]">.</span>
              </span>
            </div>
            <div className="min-w-0 space-y-1.5">
              {(face.channelRows ?? []).slice(0, 3).map((ch) => (
                <div
                  key={ch.label}
                  className="font-mono-tech flex items-center justify-between gap-2 rounded-lg border border-[#38BDF8]/22 bg-[#090D16]/82 px-2.5 py-1 text-[10px]"
                >
                  <span className="font-semibold text-[#38BDF8]">{ch.label}</span>
                  <span className="truncate text-[#E2E8F0]">{ch.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#38BDF8]/36 bg-gradient-to-br from-[#131E35] via-[#0C1322] to-[#0B192E] p-4 shadow-[0_18px_40px_-18px_rgba(3,7,18,0.92)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 86% 14%, ${face.accentHex}30 0%, ${face.glowHex}0c 40%, rgba(9,13,22,0) 70%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <p
          className="font-mono-tech truncate text-[9.5px] font-semibold tracking-[0.16em] uppercase"
          style={{ color: face.glowHex }}
        >
          {face.eyebrow}
        </p>
        <span className="font-mono-tech shrink-0 rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/16 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#F3F6FC]">
          {face.step}
        </span>
      </div>

      <div className="relative z-10">{renderBody()}</div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#94A3B8]/16 pt-2.5 font-mono-tech text-[9.5px] font-semibold tracking-[0.13em] uppercase">
        <span style={{ color: face.glowHex }}>{face.footerLeft}</span>
        <span className="text-[#F3F6FC]">{face.footerRight}</span>
      </div>
    </div>
  );
}

/**
 * In-flow compact bespoke card rendered on mobile (`< 1024px`).
 * Zero JS scroll listeners (100% native mobile scroll smoothness), while exposing
 * its DOM rect via `data-mobile-card-slot` so `MobileCardTransitionOverlay` can
 * morph it straight into the Floating Bottom Dock when switching pages.
 */
export function MobilePageCard({
  sectionId,
  locale,
  className = "",
}: MobilePageCardProps) {
  const pathname = usePathname() || `/${locale}`;
  const [hiddenDuringTransit, setHiddenDuringTransit] = useState(false);

  useEffect(() => {
    const handleVisibility = (event: Event) => {
      const hidden = (event as CustomEvent<{ hidden: boolean }>).detail?.hidden;
      setHiddenDuringTransit(Boolean(hidden));
    };

    window.addEventListener(MOBILE_CARD_VISIBILITY_EVENT, handleVisibility);
    return () =>
      window.removeEventListener(MOBILE_CARD_VISIBILITY_EVENT, handleVisibility);
  }, []);

  const face = resolveCardFace(sectionId, pathname, locale);

  return (
    <div
      data-mobile-card-slot={sectionId}
      style={{ opacity: hiddenDuringTransit ? 0 : 1 }}
      className={`mx-auto w-full max-w-[440px] lg:hidden ${className}`}
    >
      <MobileCompactCardSurface face={face} />
    </div>
  );
}
