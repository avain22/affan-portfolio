import Image from "next/image";
import { ArrowRight, Compass, MapPin, Sparkles, Target } from "lucide-react";
import { profile } from "@/content/profile";
import { journeyMilestones } from "@/content/journey";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { withBasePath } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";
import { CvActionButton } from "@/components/ui/CvActionButton";

interface AboutContentProps {
  locale: Locale;
  dict: Dictionary;
}

export function AboutContent({ locale, dict }: AboutContentProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Section 1: About Intro — Sticky Portrait 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId="about-intro"
        side="right"
        locale={locale}
        initialVisible
      >
        <Reveal>
          <SectionHeader
            eyebrow={dict.about.eyebrow}
            title={dict.about.title}
            subtitle={pickLocale(profile.professionalTitle, locale)}
          />
        </Reveal>

        {/* Mobile portrait card */}
        <Reveal className="mt-10 lg:hidden">
          <div className="surface-card overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#0F1624]">
              <Image
                src={withBasePath(profile.profileImage)}
                alt={`${profile.fullName} portrait`}
                fill
                priority
                sizes="100vw"
                className="scale-[1.12] object-cover object-[50%_44%]"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-7">
          <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed sm:text-lg">
            {dict.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-lg font-medium text-[#F3F6FC] sm:text-xl"
                    : "text-[#94A3B8]"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Compact identity telemetry bar */}
          <Reveal delay={0.12}>
            <div className="surface-card grid gap-4 rounded-2xl p-6 text-xs sm:grid-cols-3">
              <div>
                <p className="font-mono-tech tracking-[0.16em] text-[#94A3B8] uppercase">
                  {dict.about.profileCard.focusLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F3F6FC]">
                  {dict.about.profileCard.disciplineValue}
                </p>
              </div>
              <div>
                <p className="font-mono-tech tracking-[0.16em] text-[#94A3B8] uppercase">
                  {dict.about.profileCard.locationLabel}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F3F6FC]">
                  <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                  <span>{pickLocale(profile.location, locale)}</span>
                </p>
              </div>
              <div>
                <p className="font-mono-tech tracking-[0.16em] text-[#94A3B8] uppercase">
                  {dict.about.profileCard.statusLabel}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#38BDF8]">
                  {pickLocale(profile.availability.label, locale)}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Personal philosophy statement */}
          <Reveal delay={0.15}>
            <blockquote className="glass-panel rounded-2xl border border-[#3B82F6]/35 p-7">
              <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#38BDF8] uppercase">
                {dict.about.philosophyLabel}
              </p>
              <p className="font-display mt-3 text-xl font-semibold tracking-tight text-[#F3F6FC] sm:text-2xl">
                &ldquo;{dict.about.philosophyQuote}&rdquo;
              </p>
            </blockquote>
          </Reveal>

          {/* Academic Background */}
          <Reveal delay={0.18}>
            <div className="surface-card rounded-2xl p-7">
              <h2 className="font-display text-xl font-semibold text-[#F3F6FC]">
                {dict.about.backgroundTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {dict.about.backgroundBody}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.22} className="flex flex-wrap items-center gap-3.5 pt-2">
            <CvActionButton locale={locale} dict={dict} variant="primary" size="md" />
            <MagneticButton href={`/${locale}/projects`} variant="secondary" size="md">
              <span>{dict.hero.exploreProjects}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </Reveal>
        </div>
      </ShowcaseSection>

      {/* Section 2: Interests + Current Focus — Sticky 3D Card on LEFT */}
      <div className="mt-24 border-t border-[#38BDF8]/14 pt-20">
        <ShowcaseSection sectionId="about-focus" side="left" locale={locale}>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="surface-card h-full rounded-2xl p-7 lg:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/14 text-[#38BDF8]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-xl font-semibold text-[#F3F6FC]">
                    {dict.about.interestsTitle}
                  </h2>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {dict.about.interests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="surface-card h-full rounded-2xl p-7 lg:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/14 text-[#38BDF8]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-xl font-semibold text-[#F3F6FC]">
                    {dict.about.focusTitle}
                  </h2>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {dict.about.focusItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </ShowcaseSection>
      </div>

      {/* Section 3: Journey Preview — Sticky 3D Card on RIGHT */}
      <section className="mt-24 border-t border-[#38BDF8]/14 pt-20">
        <ShowcaseSection sectionId="about-journey" side="right" locale={locale}>
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#38BDF8] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2025 — 2026 ONWARD</span>
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold text-[#F3F6FC] sm:text-3xl">
                {dict.about.journeyCtaTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#94A3B8]">
                {dict.about.journeyCtaDesc}
              </p>
            </div>
            <MagneticButton href={`/${locale}/journey`} variant="primary" size="md">
              <span>{dict.about.journeyCtaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </Reveal>

          <div className="mt-10 flex flex-col gap-4 border-l border-[#3B82F6]/50 pl-6">
            {journeyMilestones.map((milestone, idx) => (
              <Reveal key={milestone.id} delay={idx * 0.05}>
                <article className="surface-card rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#38BDF8]">
                      {milestone.year}
                    </span>
                    <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#94A3B8] uppercase">
                      {pickLocale(milestone.phase, locale)}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[#F3F6FC]">
                    {pickLocale(milestone.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {pickLocale(milestone.description, locale)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </ShowcaseSection>
      </section>
    </div>
  );
}
