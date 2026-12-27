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
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-[#38BDF8]/32 bg-[#090D16]">
            <Image
              src={withBasePath(profile.profileImage)}
              alt={`${profile.fullName} portrait`}
              fill
              priority
              sizes="328px"
              className="scale-[1.12] object-cover object-[50%_44%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090D16]/90 to-transparent" />
            {face.statusBadge && (
              <span className="font-mono-tech absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/38 bg-[#090D16]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#93C5FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {face.statusBadge}
              </span>
            )}
          </div>

          <div className="mt-3">
            <p className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>
        </div>
      );

    case "bento":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.55rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          {face.bentoTiles && face.bentoTiles.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {face.bentoTiles.slice(0, 4).map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-xl border border-[#3B82F6]/26 bg-[#090D16]/80 px-3 py-2.5"
                >
                  <p className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#38BDF8] uppercase">
                    {tile.label}
                  </p>
                  <p className="mt-1 truncate text-[13px] font-semibold text-[#F3F6FC]">
                    {tile.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {face.quoteText && (
            <div className="mt-3 rounded-xl border-l-2 border-[#38BDF8] bg-[#101C34]/85 px-3.5 py-2.5 text-[12px] leading-relaxed text-[#E2E8F0] italic">
              &ldquo;{face.quoteText}&rdquo;
            </div>
          )}
        </div>
      );

    case "terminal":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="font-display text-[1.5rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-[#38BDF8]/28 bg-[#070B13]">
            <div className="flex items-center justify-between bg-[#111A2D] px-3 py-1.5 font-mono-tech text-[10px] text-[#93C5FD]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#3B82F6]/80" />
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]/70" />
                <span className="h-2 w-2 rounded-full bg-[#94A3B8]/40" />
              </span>
              <span className="truncate">{face.terminalTitle ?? "code.alg"}</span>
            </div>
            <div className="space-y-1 px-3 py-2.5 font-mono-tech text-[11px] leading-relaxed text-[#CBD5E1]">
              {(face.terminalLines ?? face.highlights).slice(0, 3).map((line) => (
                <p key={line} className="truncate">
                  <span className="text-[#38BDF8]">› </span>
                  {line}
                </p>
              ))}
            </div>
          </div>

          {face.terminalRows && face.terminalRows.length > 0 && (
            <div className="mt-3 space-y-2">
              {face.terminalRows.slice(0, 3).map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#38BDF8]/18 bg-[#090D16]/80 px-3 py-2 text-[12px] font-medium text-[#F3F6FC]"
                >
                  <span className="truncate">{row.label}</span>
                  <span
                    className={
                      row.tone === "emerald"
                        ? "font-mono-tech shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-semibold tracking-wider text-emerald-300"
                        : "font-mono-tech shrink-0 rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/16 px-2 py-0.5 text-[9.5px] font-semibold tracking-wider text-[#93C5FD]"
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
            <h3 className="font-display text-[1.55rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          {face.matrixChips && face.matrixChips.length > 0 && (
            <div className="mt-3 rounded-xl border border-[#3B82F6]/24 bg-[#090D16]/78 p-3">
              <p className="font-mono-tech mb-2 text-[9.5px] tracking-[0.16em] text-[#38BDF8] uppercase">
                STACK // MODULES
              </p>
              <div className="flex flex-wrap gap-1.5">
                {face.matrixChips.slice(0, 7).map((chip) => (
                  <span
                    key={chip}
                    className="font-mono-tech rounded-lg border border-[#38BDF8]/28 bg-[#3B82F6]/16 px-2.5 py-1 text-[11px] font-medium text-[#F3F6FC]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          )}

          {face.matrixMeters && face.matrixMeters.length > 0 && (
            <div className="mt-3 space-y-2.5 rounded-xl border border-[#38BDF8]/18 bg-[#090D16]/78 p-3">
              {face.matrixMeters.slice(0, 3).map((meter) => (
                <div
                  key={meter.label}
                  className="flex items-center justify-between gap-2 text-[12px] text-[#CBD5E1]"
                >
                  <span className="truncate font-medium">{meter.label}</span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {[1, 2, 3, 4].map((seg) => (
                      <span
                        key={seg}
                        className={
                          seg <= meter.level
                            ? "h-1.5 w-4 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]"
                            : "h-1.5 w-4 rounded-full bg-[#94A3B8]/20"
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
            <h3 className="font-display text-[1.55rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          <div className="relative mt-3 ml-1.5 space-y-3.5 border-l-2 border-[#38BDF8]/45 pl-4">
            {(face.timelineNodes ?? []).slice(0, 3).map((node) => (
              <div key={`${node.period}-${node.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[1.34rem] h-2.5 w-2.5 rounded-full border-2 border-[#090D16] bg-[#38BDF8]"
                />
                <p className="font-mono-tech text-[10px] tracking-[0.15em] text-[#38BDF8] uppercase">
                  {node.period}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-snug font-semibold text-[#F3F6FC]">
                  {node.title}
                </p>
                <p className="text-[11.5px] text-[#94A3B8]">{node.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "pass":
      return (
        <div className="relative z-10 my-3.5 flex flex-1 flex-col items-center justify-between text-center">
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/50 bg-gradient-to-br from-[#3B82F6]/30 via-[#0C1426] to-[#090D16]">
              <span className="font-display text-3xl font-bold text-[#F3F6FC]">
                A<span className="text-[#38BDF8]">.</span>
              </span>
            </div>
            <h3 className="font-display mt-3.5 text-[1.5rem] leading-tight font-bold tracking-tight text-[#F3F6FC]">
              {face.headline}
            </h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[#94A3B8]">
              {face.subline}
            </p>
          </div>

          <div className="mt-3 w-full space-y-2 text-left">
            {(face.channelRows ?? []).slice(0, 3).map((ch) => (
              <div
                key={ch.label}
                className="font-mono-tech flex items-center justify-between gap-2 rounded-xl border border-[#38BDF8]/22 bg-[#090D16]/82 px-3 py-2 text-[11px]"
              >
                <span className="font-semibold tracking-[0.12em] text-[#38BDF8]">
                  {ch.label}
                </span>
                <span className="truncate text-[#E2E8F0]">{ch.value}</span>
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
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: faceTransform,
        }}
        className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[#38BDF8]/40 bg-gradient-to-br from-[#0F182D] via-[#090F1D] to-[#0C1A30] p-6 text-center shadow-[0_24px_50px_-24px_rgba(3,7,18,0.92)]"
      >
        {/* Opacity-only pre-painted hover border glow (zero box-shadow repaint!) */}
        <div
          aria-hidden="true"
          style={{ opacity: hovered ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#38BDF8]/80 transition-opacity duration-200"
        />

        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ opacity: 0, transition: "opacity 240ms ease" }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        <p className="font-mono-tech relative z-10 text-[10px] tracking-[0.2em] text-[#94A3B8] uppercase">
          {face.step} · {face.eyebrow}
        </p>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#38BDF8]/45 bg-[#090D16]/85">
            <span className="font-display text-4xl font-bold text-[#F3F6FC]">
              A<span className="text-[#38BDF8]">.</span>
            </span>
          </div>
          <p className="font-display mt-6 text-xl font-bold text-[#F3F6FC]">
            {face.headline}
          </p>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Beyond Code, Building Impact.
          </p>
        </div>

        <span className="font-mono-tech relative z-10 rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/12 px-3 py-1 text-[10px] tracking-[0.16em] text-[#93C5FD] uppercase">
          AFFAN // 2026
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: faceTransform,
      }}
      className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#94A3B8]/28 bg-gradient-to-br from-[#131E35] via-[#0C1322] to-[#0B192E] p-6 shadow-[0_24px_50px_-24px_rgba(3,7,18,0.92)]"
    >
      {/* Pre-painted hover rim glow — GPU opacity-only transition (0 repaint!) */}
      <div
        aria-hidden="true"
        style={{ opacity: hovered ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#38BDF8]/75 transition-opacity duration-200"
      />

      {/* Ambient top-right spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 86% 14%, ${face.accentHex}34 0%, ${face.glowHex}0e 38%, rgba(9,13,22,0) 68%)`,
        }}
      />

      {/* Dynamic cursor-tracking specular glass glare */}
      <div
        ref={glareRef}
        aria-hidden="true"
        style={{ opacity: 0, transition: "opacity 240ms ease" }}
        className="pointer-events-none absolute inset-0 z-20"
      />

      {/* Top accent bar + step badge */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span
            className="h-1 w-16 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${face.accentHex}, ${face.glowHex})`,
            }}
          />
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#F3F6FC]">
            {face.step}
          </span>
        </div>

        <p
          className="font-mono-tech mt-3 text-[10px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: face.glowHex }}
        >
          {face.eyebrow}
        </p>
      </div>

      {/* Distinct bespoke body layout per page/section */}
      {renderVariantBody(face)}

      {/* Footer strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#94A3B8]/16 pt-3 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase">
        <span style={{ color: face.glowHex }}>{face.footerLeft}</span>
        <span className="text-[#F3F6FC]">{face.footerRight}</span>
      </div>
    </div>
  );
}
