"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, ChevronDown, Info } from "lucide-react";
import { experiences } from "@/content/experience";
import type { ExperienceEntry } from "@/content/types";
import { pickLocale, pickLocaleList, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl, withBasePath } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";

interface ExperienceTimelineProps {
  locale: Locale;
  dict: Dictionary;
}

function ExperienceCardItem({
  entry,
  locale,
  dict,
  delay,
}: {
  entry: ExperienceEntry;
  locale: Locale;
  dict: Dictionary;
  delay: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const highlights = pickLocaleList(entry.impactHighlights, locale);
  const responsibilities = pickLocaleList(entry.responsibilities, locale);
  const contributions = pickLocaleList(entry.contributions, locale);
  const achievements = pickLocaleList(entry.achievements, locale);
  const hasOrgUrl = isConfiguredUrl(entry.organizationUrl ?? null);

  return (
    <Reveal delay={delay}>
      <li className="relative">
        <span
          aria-hidden="true"
          className="absolute top-7 -left-[1.68rem] flex h-5 w-5 items-center justify-center rounded-full border border-[#3B82F6]/65 bg-[#090D16] shadow-[0_0_16px_rgba(59,130,246,0.5)] sm:-left-[2.45rem]"
        >
          <span className="h-2 w-2 rounded-full bg-[#93C5FD]" />
        </span>

        <article className="surface-card rounded-3xl p-5 sm:p-7">
          {/* Compact scannable header: Logo/Badge + Org Link + Position + Period */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#38BDF8]/14 pb-5 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3.5">
              {/* Organization Logo or Crisp Monogram Emblem */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#38BDF8]/28 bg-[#0B1221] shadow-sm">
                {entry.logo ? (
                  <Image
                    src={withBasePath(entry.logo)}
                    alt={`${entry.organization} logo`}
                    fill
                    sizes="44px"
                    className="object-contain p-1.5"
                  />
                ) : (
                  <span className="font-mono-tech text-[10px] font-bold tracking-[0.08em] text-[#38BDF8]">
                    {entry.badgeCode}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {hasOrgUrl ? (
                    <a
                      href={entry.organizationUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tech inline-flex items-center gap-1 text-xs font-medium tracking-[0.12em] text-[#38BDF8] uppercase transition-colors hover:text-[#93C5FD]"
                    >
                      <span>{entry.organization}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[#38BDF8] uppercase">
                      {entry.organization}
                    </span>
                  )}

                  {entry.isPlaceholder && (
                    <span className="font-mono-tech rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-amber-200 uppercase">
                      {dict.experience.pendingVerification}
                    </span>
                  )}
                </div>

                <h2 className="font-display mt-1.5 text-lg font-bold text-[#F3F6FC] sm:text-xl">
                  {pickLocale(entry.position, locale)}
                </h2>
              </div>
            </div>

            <div className="font-mono-tech inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#38BDF8]/20 bg-[#131B2E]/85 px-3 py-1 text-[11px] text-[#94A3B8]">
              <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span>{pickLocale(entry.period, locale)}</span>
            </div>
          </div>

          {/* Concise 1-sentence summary */}
          <p className="mt-4 text-sm leading-relaxed text-[#F3F6FC]/85">
            {pickLocale(entry.summary, locale)}
          </p>

          {/* Scannable Impact Highlight Chips */}
          {highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {highlights.map((chip) => (
                <span
                  key={chip}
                  className="font-mono-tech rounded-lg border border-[#38BDF8]/22 bg-[#131B2E]/80 px-2.5 py-1 text-[11px] font-medium text-[#93C5FD]"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {/* Expandable Details Toggle — keeps initial screen crisp & clutter-free */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#38BDF8]/12 pt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/28 bg-[#0B1221]/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#93C5FD] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
            >
              <span>
                {expanded
                  ? locale === "id"
                    ? "Sembunyikan Detail"
                    : "Hide Details"
                  : locale === "id"
                    ? "Lihat Detail"
                    : "View Details"}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {hasOrgUrl && (
              <a
                href={entry.organizationUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
              >
                <span>{locale === "id" ? "Tautan Bukti" : "Verify Link"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {expanded && (
            <div className="mt-5 grid gap-5 border-t border-[#38BDF8]/12 pt-5 md:grid-cols-3">
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
                  {dict.experience.responsibilities}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#94A3B8]">
                  {responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
                  {dict.experience.contributions}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#94A3B8]">
                  {contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
                  {dict.experience.achievements}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#94A3B8]">
                  {achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {entry.images.length > 0 && (
            <div className="mt-5 grid gap-4 border-t border-[#38BDF8]/14 pt-5 sm:grid-cols-2">
              {entry.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#38BDF8]/18 bg-[#090D16]"
                >
                  <Image
                    src={withBasePath(img.src)}
                    alt={pickLocale(img.alt, locale)}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </article>
      </li>
    </Reveal>
  );
}

export function ExperienceTimeline({ locale, dict }: ExperienceTimelineProps) {
  const hasPlaceholders = experiences.some((entry) => entry.isPlaceholder);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Section 1: Engineering Teams (Tim Teknis) — Sticky 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId="experience-top"
        side="right"
        locale={locale}
        initialVisible
      >
        <Reveal>
          <SectionHeader
            eyebrow={dict.experience.eyebrow}
            title={dict.experience.title}
            subtitle={dict.experience.subtitle}
          />
        </Reveal>

        {hasPlaceholders && (
          <Reveal delay={0.05} className="mt-8">
            <div className="glass-panel flex items-start gap-3 rounded-2xl px-5 py-4 text-xs leading-relaxed text-[#94A3B8]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <p>{dict.experience.placeholderNotice}</p>
            </div>
          </Reveal>
        )}

        <div className="relative mt-12 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 w-px bg-gradient-to-b from-[#3B82F6]/80 via-[#38BDF8]/35 to-transparent sm:left-4"
          />
          <ol className="space-y-6">
            {experiences.slice(0, 2).map((entry, idx) => (
              <ExperienceCardItem
                key={entry.id}
                entry={entry}
                locale={locale}
                dict={dict}
                delay={idx * 0.06}
              />
            ))}
          </ol>
        </div>
      </ShowcaseSection>

      {/* Section 2: HIPMI (Business Ideation & Leadership) — Sticky 3D Card on LEFT */}
      <div className="mt-16 border-t border-[#38BDF8]/14 pt-14">
        <ShowcaseSection sectionId="experience-hipmi" side="left" locale={locale}>
          <div className="relative pl-8 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-px bg-gradient-to-b from-[#38BDF8]/70 via-[#3B82F6]/30 to-transparent sm:left-4"
            />
            <ol className="space-y-6">
              {experiences.slice(2, 4).map((entry, idx) => (
                <ExperienceCardItem
                  key={entry.id}
                  entry={entry}
                  locale={locale}
                  dict={dict}
                  delay={idx * 0.06}
                />
              ))}
            </ol>
          </div>
        </ShowcaseSection>
      </div>

      {/* Section 3: HIMAMIRA (Campus Organizational Leadership) — Sticky 3D Card on RIGHT */}
      <div className="mt-16 border-t border-[#38BDF8]/14 pt-14">
        <ShowcaseSection sectionId="experience-himamira" side="right" locale={locale}>
          <div className="relative pl-8 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-px bg-gradient-to-b from-[#3B82F6]/80 via-[#38BDF8]/35 to-transparent sm:left-4"
            />
            <ol className="space-y-6">
              {experiences.slice(4).map((entry, idx) => (
                <ExperienceCardItem
                  key={entry.id}
                  entry={entry}
                  locale={locale}
                  dict={dict}
                  delay={idx * 0.06}
                />
              ))}
            </ol>
          </div>
        </ShowcaseSection>
      </div>
    </div>
  );
}
