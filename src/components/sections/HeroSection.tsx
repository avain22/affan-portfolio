"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl } from "@/lib/utils";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { CvActionButton } from "@/components/ui/CvActionButton";
import { HeroCenterpiece } from "@/components/three/HeroCenterpiece";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
}

const techRibbonItems = [
  "TypeScript",
  "Node.js",
  "Golang",
  "Python",
  "C++",
  "MySQL",
  "SQL",
  "Next.js",
];

export function HeroSection({ locale, dict }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasGithub = isConfiguredUrl(profile.githubUrl);
  const hasLinkedin = isConfiguredUrl(profile.linkedinUrl);

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      data-card-section="home-hero"
      data-card-side="right"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 py-10 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left editorial column (Stitch Home layout) */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            {...fadeProps(0.04)}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-[#38BDF8] uppercase">
              {profile.displayName} {"//"} {pickLocale(profile.tagline, locale)}
            </span>
          </motion.div>

          <motion.div {...fadeProps(0.1)} className="mt-5">
            <span className="font-mono-tech inline-flex items-center gap-2.5 rounded-full border border-[#3B82F6]/35 bg-[#101727]/85 px-4 py-1.5 text-[11px] tracking-[0.12em] text-[#F3F6FC] backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
              </span>
              <span>{pickLocale(profile.availability.label, locale)}</span>
            </span>
          </motion.div>

          <motion.h1
            {...fadeProps(0.16)}
            className="font-display mt-7 text-4xl leading-[1.06] font-bold tracking-tight text-[#F3F6FC] sm:text-5xl md:text-6xl lg:text-[3.85rem]"
          >
            {dict.hero.headline}
          </motion.h1>

          <motion.p
            {...fadeProps(0.22)}
            className="font-mono-tech mt-5 text-xs tracking-[0.14em] text-[#38BDF8] uppercase sm:text-sm"
          >
            {dict.hero.subheadline}
          </motion.p>

          <motion.p
            {...fadeProps(0.28)}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {dict.hero.description}
          </motion.p>

          {/* Conversion CTAs */}
          <motion.div
            {...fadeProps(0.34)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href={`/${locale}/projects`} variant="primary" size="lg">
              <span>{dict.hero.exploreProjects}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <CvActionButton locale={locale} dict={dict} variant="secondary" size="lg" />
          </motion.div>

          {/* Social chips (Stitch Home style) */}
          <motion.div
            {...fadeProps(0.4)}
            className="mt-8 flex flex-wrap items-center gap-3 text-xs"
          >
            {hasGithub ? (
              <a
                href={profile.githubUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/24 bg-[#101727]/80 px-4 py-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
              >
                <GithubIcon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <Link
                href={`/${locale}/contact`}
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/24 bg-[#101727]/80 px-4 py-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
              >
                <GithubIcon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>GitHub</span>
              </Link>
            )}

            {hasLinkedin ? (
              <a
                href={profile.linkedinUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/24 bg-[#101727]/80 px-4 py-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <Link
                href={`/${locale}/contact`}
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/24 bg-[#101727]/80 px-4 py-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>LinkedIn</span>
              </Link>
            )}

            <a
              href="#overview"
              className="font-mono-tech ml-2 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#94A3B8] uppercase transition-colors hover:text-[#93C5FD]"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span>{dict.hero.scrollIndicator}</span>
            </a>
          </motion.div>
        </div>

        {/* Right dedicated showcase column reserving the empty slot for the single 3D card */}
        <div className="lg:col-span-5 lg:self-stretch">
          <HeroCenterpiece locale={locale} />
        </div>
      </div>

      {/* Executive cobalt-cyan tech strip */}
      <div className="accent-ribbon mt-6 w-full py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 sm:justify-between lg:px-8">
          {techRibbonItems.map((item) => (
            <span
              key={item}
              className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#F3F6FC]/90 uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
