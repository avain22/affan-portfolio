"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { journeyMilestones } from "@/content/journey";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface JourneyTimelineProps {
  locale: Locale;
  dict: Dictionary;
}

export function JourneyTimeline({ locale, dict }: JourneyTimelineProps) {
  const prefersReducedMotion = useReducedMotion();

  const phase2025 = journeyMilestones.filter((m) => m.year === "2025");
  const phase2026 = journeyMilestones.filter((m) => m.year === "2026");
  const phaseOnward = journeyMilestones.filter((m) => m.year !== "2025" && m.year !== "2026");

  const renderTimeline = (items: typeof journeyMilestones) => (
    <div className="relative pl-8 sm:pl-12">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-[#3B82F6] via-[#38BDF8]/50 to-transparent sm:left-4"
      />
      <ol className="space-y-8">
        {items.map((milestone, index) => (
          <motion.li
            key={milestone.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.48,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[1.68rem] flex h-5 w-5 items-center justify-center rounded-full border border-[#93C5FD]/70 bg-[#090D16] shadow-[0_0_20px_rgba(59,130,246,0.65)] sm:-left-[2.45rem]"
            >
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            </span>

            <article className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#93C5FD]">
                  {milestone.year}
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#94A3B8] uppercase">
                  {pickLocale(milestone.phase, locale)}
                </span>
              </div>

              <h2 className="font-display mt-5 text-xl font-bold tracking-tight text-[#F3F6FC] sm:text-2xl">
                {pickLocale(milestone.title, locale)}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {pickLocale(milestone.description, locale)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {milestone.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-md border border-[#38BDF8]/18 bg-[#131B2E]/85 px-2.5 py-1 text-[11px] text-[#93C5FD]/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Phase 2025 — Sticky 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId="journey-2025"
        side="right"
        locale={locale}
        initialVisible
      >
        <Link
          href={`/${locale}/about`}
          className="font-mono-tech mb-8 inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#94A3B8] uppercase transition-colors hover:text-[#93C5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.journey.backToAbout}</span>
        </Link>

        <SectionHeader
          eyebrow={dict.journey.eyebrow}
          title={dict.journey.title}
          subtitle={dict.journey.subtitle}
        />

        <div className="mt-14">{renderTimeline(phase2025)}</div>
      </ShowcaseSection>

      {/* Phase 2026 — Sticky 3D Card on LEFT */}
      <div className="mt-20 border-t border-[#38BDF8]/14 pt-16">
        <ShowcaseSection sectionId="journey-2026" side="left" locale={locale}>
          {renderTimeline(phase2026)}
        </ShowcaseSection>
      </div>

      {/* Phase 2026 ONWARD — Sticky 3D Card on RIGHT */}
      <div className="mt-20 border-t border-[#38BDF8]/14 pt-16">
        <ShowcaseSection sectionId="journey-onward" side="right" locale={locale}>
          {renderTimeline(phaseOnward)}

          <div className="mt-14">
            <div className="glass-panel rounded-3xl p-8 sm:flex sm:items-center sm:justify-between sm:gap-8 lg:p-10">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold text-[#F3F6FC]">
                  {dict.journey.nextStepTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {dict.journey.nextStepBody}
                </p>
              </div>
              <div className="mt-6 sm:mt-0">
                <MagneticButton href={`/${locale}/contact`} variant="primary" size="lg">
                  <span>{dict.journey.nextStepCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </ShowcaseSection>
      </div>
    </div>
  );
}
