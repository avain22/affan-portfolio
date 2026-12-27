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
          <div className="my-2.5 grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3">
            <div className="relative h-[116px] w-[96px] overflow-hidden rounded-[6px] border border-[#0F172A]/20 bg-[#090D16]">
              <Image
                src={withBasePath(profile.profileImage)}
                alt={`${profile.fullName} portrait`}
                fill
                priority
                sizes="96px"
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
            {face.bentoTiles && face.bentoTiles.length > 0 && (
              <div className="grid grid-cols-4 gap-1.5">
                {face.bentoTiles.slice(0, 4).map((tile) => (
                  <div
                    key={tile.label}
                    className="signature-tile rounded-[5px] px-1.5 py-1.5 text-center"
                  >
                    <p className="signature-accent font-mono-tech truncate text-[7.5px] font-bold tracking-[0.08em] uppercase">
                      {tile.label}
                    </p>
                    <p className="signature-ink mt-0.5 truncate text-[10.5px] font-bold">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {face.quoteText && (
              <div className="rounded-[5px] border-l-[3px] border-[#2563EB] bg-[#0B1324] px-2.5 py-2 text-[10.5px] leading-relaxed text-[#E2E8F0] italic">
                &ldquo;{face.quoteText}&rdquo;
              </div>
            )}
          </div>
        );

      case "terminal":
        return (
          <div className="my-2.5 grid grid-cols-[1.15fr_0.85fr] gap-2">
            <div className="overflow-hidden rounded-[6px] border border-[#0F172A]/22 bg-[#09101E] px-2.5 py-2 font-mono-tech text-[9.5px] leading-relaxed text-[#E2E8F0]">
              <p className="mb-1 truncate text-[8.5px] text-[#38BDF8]">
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
          </div>
        );

      case "matrix":
        return (
          <div className="my-2.5 space-y-2">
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
                {face.matrixMeters.slice(0, 2).map((meter) => (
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
          <div className="relative my-2 ml-1.5 space-y-2 border-l-2 border-[#2563EB] pl-3">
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

  return (
    <div
      data-signature-card="true"
      className="signature-card-surface relative flex w-full flex-col justify-between overflow-hidden rounded-[10px] py-3.5 pr-4 pl-8"
    >
      <div
        aria-hidden="true"
        className="signature-card-foil pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="signature-card-spine absolute top-0 bottom-0 left-0 z-10 flex w-5 items-center justify-center"
      >
        <span className="font-mono-tech rotate-180 whitespace-nowrap text-[7px] font-bold tracking-[0.22em] uppercase [writing-mode:vertical-rl]">
          AFFAN // TEL-U &apos;25
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <p className="signature-accent font-mono-tech truncate text-[9px] font-bold tracking-[0.15em] uppercase">
          {face.eyebrow}
        </p>
        <span className="signature-badge font-mono-tech shrink-0 rounded-[4px] px-2 py-0.5 text-[9px] font-bold tracking-[0.12em]">
          {face.step}
        </span>
      </div>

      <div className="relative z-10">{renderBody()}</div>

      <div className="signature-divider relative z-10 flex items-center justify-between border-t pt-2 font-mono-tech text-[9px] font-bold tracking-[0.12em] uppercase">
        <span className="signature-accent">{face.footerLeft}</span>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="signature-card-barcode h-2.5 w-10 opacity-85"
          />
          <span className="signature-ink">{face.footerRight}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * In-flow compact bespoke card rendered on mobile (`< 1024px`).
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
      className={`relative mx-auto w-full max-w-[440px] lg:hidden ${className}`}
    >
      {/* Blue-cyan ambient glow following the compact mobile card in BOTH Dark & Light modes */}
      <div
        aria-hidden="true"
        className="signature-card-halo pointer-events-none absolute -inset-7 rounded-full opacity-90"
      />
      <MobileCompactCardSurface face={face} />
    </div>
  );
}
