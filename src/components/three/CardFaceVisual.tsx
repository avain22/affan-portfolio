"use client";

import type { RefObject } from "react";
import Image from "next/image";
import { profile } from "@/content/profile";
import type { DynamicCardFace } from "@/content/cardDeck";
import { withBasePath } from "@/lib/utils";

interface CardFaceVisualProps {
  face: DynamicCardFace;
  showCrest: boolean;
  hovered: boolean;
  glareRef: RefObject<HTMLDivElement | null>;
  isBackFace?: boolean;
}

function renderVariantBody(face: DynamicCardFace) {
  switch (face.variant) {
    case "portrait":
      return (
        <div className="relative z-10 my-3 flex flex-1 flex-col justify-between">
          <div className="relative aspect-[4/4.25] w-full overflow-hidden rounded-[6px] border border-[#0F172A]/18 bg-[#090D16]">
            <Image
              src={withBasePath(profile.profileImage)}
              alt={`${profile.fullName} portrait`}
              fill
              priority
              sizes="300px"
              className="scale-[1.12] object-cover object-[50%_44%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090D16]/85 to-transparent" />
            {face.statusBadge && (
              <span className="font-mono-tech absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-[4px] border border-[#38BDF8]/50 bg-[#090D16]/90 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] text-[#E0F2FE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {face.statusBadge}
              </span>
            )}
          </div>

          <div className="mt-3">
            <p className="signature-ink font-display text-[1.7rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </p>
            <p className="signature-muted mt-0.5 text-[12.5px] leading-relaxed">
              {face.subline}
            </p>
          </div>
        </div>
      );

    case "bento":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="signature-ink font-display text-[1.48rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </h3>
            <p className="signature-muted mt-1 text-[12px] leading-relaxed">
              {face.subline}
            </p>
          </div>

          {face.bentoTiles && face.bentoTiles.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {face.bentoTiles.slice(0, 4).map((tile) => (
                <div
                  key={tile.label}
                  className="signature-tile rounded-[6px] px-2.5 py-2"
                >
                  <p className="signature-accent font-mono-tech text-[9px] font-bold tracking-[0.13em] uppercase">
                    {tile.label}
                  </p>
                  <p className="signature-ink mt-0.5 truncate text-[12.5px] font-bold">
                    {tile.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {face.quoteText && (
            <div className="mt-3 rounded-[6px] border-l-[3px] border-[#2563EB] bg-[#0B1324] px-3 py-2.5 text-[11.5px] leading-relaxed text-[#E2E8F0] italic">
              &ldquo;{face.quoteText}&rdquo;
            </div>
          )}
        </div>
      );

    case "terminal":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="signature-ink font-display text-[1.45rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </h3>
            <p className="signature-muted mt-1 text-[11.5px] leading-relaxed">
              {face.subline}
            </p>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-[6px] border border-[#0F172A]/25 bg-[#09101E]">
            <div className="flex items-center justify-between bg-[#142038] px-2.5 py-1.5 font-mono-tech text-[9.5px] text-[#93C5FD]">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#94A3B8]/40" />
              </span>
              <span className="truncate">{face.terminalTitle ?? "code.alg"}</span>
            </div>
            <div className="space-y-1 px-2.5 py-2 font-mono-tech text-[10.5px] leading-relaxed text-[#E2E8F0]">
              {(face.terminalLines ?? face.highlights).slice(0, 3).map((line) => (
                <p key={line} className="truncate">
                  <span className="text-[#38BDF8]">› </span>
                  {line}
                </p>
              ))}
            </div>
          </div>

          {face.terminalRows && face.terminalRows.length > 0 && (
            <div className="mt-2.5 space-y-1.5">
              {face.terminalRows.slice(0, 3).map((row) => (
                <div
                  key={row.label}
                  className="signature-tile flex items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-[11.5px] font-semibold"
                >
                  <span className="signature-ink truncate">{row.label}</span>
                  <span
                    className={
                      row.tone === "emerald"
                        ? "font-mono-tech shrink-0 rounded-[4px] bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white"
                        : "font-mono-tech shrink-0 rounded-[4px] bg-[#1D4ED8] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white"
                    }
                  >
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "matrix":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="signature-ink font-display text-[1.48rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </h3>
            <p className="signature-muted mt-1 text-[12px] leading-relaxed">
              {face.subline}
            </p>
          </div>

          {face.matrixChips && face.matrixChips.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {face.matrixChips.slice(0, 7).map((chip) => (
                <span
                  key={chip}
                  className="signature-badge font-mono-tech rounded-[4px] px-2 py-1 text-[10.5px] font-semibold"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {face.matrixMeters && face.matrixMeters.length > 0 && (
            <div className="signature-tile mt-3 space-y-2 rounded-[6px] p-2.5">
              {face.matrixMeters.slice(0, 3).map((meter) => (
                <div
                  key={meter.label}
                  className="signature-ink flex items-center justify-between gap-2 text-[11.5px] font-semibold"
                >
                  <span className="truncate">{meter.label}</span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {[1, 2, 3, 4].map((seg) => (
                      <span
                        key={seg}
                        className={
                          seg <= meter.level
                            ? "h-1.5 w-3.5 rounded-[2px] bg-gradient-to-r from-[#1D4ED8] to-[#38BDF8]"
                            : "h-1.5 w-3.5 rounded-[2px] bg-[#64748B]/25"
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
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="signature-ink font-display text-[1.48rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </h3>
            <p className="signature-muted mt-1 text-[12px] leading-relaxed">
              {face.subline}
            </p>
          </div>

          <div className="relative mt-3 ml-1.5 space-y-3 border-l-2 border-[#2563EB] pl-3.5">
            {(face.timelineNodes ?? []).slice(0, 3).map((node) => (
              <div key={`${node.period}-${node.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[1.22rem] h-2.5 w-2.5 rotate-45 rounded-[2px] border border-white bg-[#2563EB]"
                />
                <p className="signature-accent font-mono-tech text-[9.5px] font-bold tracking-[0.14em] uppercase">
                  {node.period}
                </p>
                <p className="signature-ink mt-0.5 text-[13px] leading-snug font-bold">
                  {node.title}
                </p>
                <p className="signature-muted text-[11px]">{node.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "pass":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col items-center justify-between text-center">
          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-[7px] border border-[#2563EB] bg-[#09101E]">
              <span className="font-display text-3xl font-bold text-white">
                A<span className="text-[#38BDF8]">.</span>
              </span>
            </div>
            <h3 className="signature-ink font-display mt-3 text-[1.45rem] leading-tight font-bold tracking-tight">
              {face.headline}
            </h3>
            <p className="signature-muted mt-0.5 text-[11.5px] leading-relaxed">
              {face.subline}
            </p>
          </div>

          <div className="mt-3 w-full space-y-1.5 text-left">
            {(face.channelRows ?? []).slice(0, 3).map((ch) => (
              <div
                key={ch.label}
                className="font-mono-tech flex items-center justify-between gap-2 rounded-[5px] bg-[#0B1324] px-2.5 py-2 text-[10.5px] text-[#F1F5F9]"
              >
                <span className="font-semibold tracking-[0.12em] text-[#38BDF8]">
                  {ch.label}
                </span>
                <span className="truncate">{ch.value}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export function CardFaceVisual({
  face,
  showCrest,
  hovered,
  glareRef,
  isBackFace = false,
}: CardFaceVisualProps) {
  const faceTransform = isBackFace
    ? "rotateY(180deg) translateZ(2px)"
    : "translateZ(2px)";

  if (showCrest) {
    return (
      <div
        data-signature-card="true"
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: faceTransform,
        }}
        className="signature-card-surface absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[10px] py-6 pr-5 pl-10 text-center"
      >
        <div
          aria-hidden="true"
          className="signature-card-foil pointer-events-none absolute inset-0"
        />

        <div
          aria-hidden="true"
          className="signature-card-spine absolute top-0 bottom-0 left-0 z-10 flex w-6 items-center justify-center"
        >
          <span className="font-mono-tech rotate-180 whitespace-nowrap text-[8px] font-bold tracking-[0.26em] uppercase [writing-mode:vertical-rl]">
            AFFAN MANGI L // TEL-U &apos;25
          </span>
        </div>

        <div
          aria-hidden="true"
          style={{ opacity: hovered ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 rounded-[10px] border-2 border-[#38BDF8]/80 transition-opacity duration-200"
        />

        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ opacity: 0, transition: "opacity 240ms ease" }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        <p className="signature-muted font-mono-tech relative z-10 text-[10px] font-semibold tracking-[0.18em] uppercase">
          {face.step} · {face.eyebrow}
        </p>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[8px] border border-[#2563EB] bg-[#09101E] shadow-lg">
            <span className="font-display text-4xl font-bold text-white">
              A<span className="text-[#38BDF8]">.</span>
            </span>
          </div>
          <p className="signature-ink font-display mt-5 text-xl font-bold">
            {face.headline}
          </p>
          <p className="signature-muted mt-1.5 text-xs">
            Beyond Code, Building Impact.
          </p>
        </div>

        <span className="signature-badge font-mono-tech relative z-10 rounded-[4px] px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase">
          AFFAN // 2026
        </span>
      </div>
    );
  }

  return (
    <div
      data-signature-card="true"
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: faceTransform,
      }}
      className="signature-card-surface absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[10px] py-5 pr-5 pl-10"
    >
      {/* Prismatic holographic pearl foil + architectural micro-dot texture */}
      <div
        aria-hidden="true"
        className="signature-card-foil pointer-events-none absolute inset-0"
      />

      {/* Signature vertical editorial spine */}
      <div
        aria-hidden="true"
        className="signature-card-spine absolute top-0 bottom-0 left-0 z-10 flex w-6 items-center justify-center"
      >
        <span className="font-mono-tech rotate-180 whitespace-nowrap text-[8px] font-bold tracking-[0.26em] uppercase [writing-mode:vertical-rl]">
          AFFAN MANGI L // TEL-U &apos;25
        </span>
      </div>

      {/* Opacity-only pre-painted hover border glow */}
      <div
        aria-hidden="true"
        style={{ opacity: hovered ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 rounded-[10px] border-2 border-[#38BDF8]/80 transition-opacity duration-200"
      />

      {/* Dynamic cursor-tracking specular prismatic glare */}
      <div
        ref={glareRef}
        aria-hidden="true"
        style={{ opacity: 0, transition: "opacity 240ms ease" }}
        className="pointer-events-none absolute inset-0 z-20"
      />

      {/* Top accent bar + step badge */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="h-[3.5px] w-14 rounded-[2px] bg-gradient-to-r from-[#1D4ED8] to-[#38BDF8]" />
          <span className="signature-badge font-mono-tech rounded-[4px] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em]">
            {face.step}
          </span>
        </div>

        <p className="signature-accent font-mono-tech mt-2.5 text-[10px] font-bold tracking-[0.16em] uppercase">
          {face.eyebrow}
        </p>
      </div>

      {/* Distinct bespoke body layout per page/section */}
      {renderVariantBody(face)}

      {/* Footer strip with signature vector barcode */}
      <div className="signature-divider relative z-10 flex items-center justify-between border-t pt-2.5 font-mono-tech text-[10px] font-bold tracking-[0.13em] uppercase">
        <span className="signature-accent">{face.footerLeft}</span>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="signature-card-barcode h-3 w-12 opacity-85"
          />
          <span className="signature-ink">{face.footerRight}</span>
        </div>
      </div>
    </div>
  );
}
