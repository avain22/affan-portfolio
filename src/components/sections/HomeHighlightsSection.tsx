import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { Reveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";

interface HomeHighlightsSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function HomeHighlightsSection({ locale, dict }: HomeHighlightsSectionProps) {
  const featured = projects.slice(0, 2);

  const directoryItems = [
    {
      index: "01",
      title: dict.nav.about,
      desc: dict.home.quickLinks.about,
      href: `/${locale}/about`,
    },
    {
      index: "02",
      title: dict.nav.skills,
      desc: dict.home.quickLinks.skills,
      href: `/${locale}/skills`,
    },
    {
      index: "03",
      title: dict.nav.experience,
      desc: dict.home.quickLinks.experience,
      href: `/${locale}/experience`,
    },
    {
      index: "04",
      title: dict.nav.journey,
      desc: dict.home.quickLinks.journey,
      href: `/${locale}/journey`,
    },
  ];

  return (
    <div id="overview" className="relative">
      {/* Section 2: Positioning & Core Pillars — Sticky 3D Card on LEFT */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-pillars" side="left" locale={locale}>
            <Reveal>
              <div className="glass-panel rounded-3xl p-8 sm:p-10 lg:p-12">
                <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                  {dict.home.positioningLabel}
                </p>
                <p className="font-display mt-4 max-w-4xl text-2xl leading-snug font-semibold tracking-tight text-[#F3F6FC] sm:text-3xl lg:text-4xl">
                  &ldquo;{pickLocale(profile.positioning, locale)}&rdquo;
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {dict.home.pillars.map((pillar, idx) => (
                <Reveal key={pillar.code} delay={idx * 0.08}>
                  <div className="surface-card h-full rounded-2xl p-6 lg:p-7">
                    <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#3B82F6]">
                      {pillar.code}
                    </span>
                    <h2 className="font-display mt-4 text-xl font-semibold text-[#F3F6FC]">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </ShowcaseSection>
        </div>
      </section>

      {/* Section 3: Selected Work — Sticky 3D Card on RIGHT */}
      <section className="border-t border-[#38BDF8]/12 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-projects" side="right" locale={locale}>
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                  {dict.home.featuredProjectsEyebrow}
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#F3F6FC] sm:text-4xl">
                  {dict.home.featuredProjectsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {dict.home.featuredProjectsSubtitle}
                </p>
              </div>
              <MagneticButton href={`/${locale}/projects`} variant="secondary" size="md">
                <span>{dict.home.viewAllProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {featured.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.1}>
                  <ProjectCard project={project} locale={locale} dict={dict} />
                </Reveal>
              ))}
            </div>
          </ShowcaseSection>
        </div>
      </section>

      {/* Section 4: Explore Further — Sticky 3D Card on LEFT */}
      <section className="border-t border-[#38BDF8]/12 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-explore" side="left" locale={locale}>
            <Reveal>
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                {dict.home.quickLinksEyebrow}
              </p>
              <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#F3F6FC] sm:text-3xl">
                {dict.home.quickLinksTitle}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {directoryItems.map((item, idx) => (
                <Reveal key={item.href} delay={idx * 0.06}>
                  <Link
                    href={item.href}
                    className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.2em] text-[#38BDF8]">
                        {item.index}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-8">
                      <h3 className="font-display text-lg font-semibold text-[#F3F6FC]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </ShowcaseSection>
        </div>
      </section>

      {/* Section 5: Final Contact CTA — Sticky 3D Card on RIGHT */}
      <section className="border-t border-[#38BDF8]/12 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-contact" side="right" locale={locale}>
            <Reveal>
              <div
                className="glass-panel relative overflow-hidden rounded-3xl px-8 py-12 sm:px-12 lg:py-16"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 92% 15%, rgba(59,130,246,0.2) 0%, rgba(14,21,36,0) 50%)",
                }}
              >
                <div className="relative max-w-2xl">
                  <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                    {dict.home.ctaEyebrow}
                  </p>
                  <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#F3F6FC] sm:text-3xl lg:text-4xl">
                    {dict.home.ctaTitle}
                  </h2>
                  <div className="mt-8">
                    <MagneticButton href={`/${locale}/contact`} variant="primary" size="lg">
                      <span>{dict.home.ctaButton}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </ShowcaseSection>
        </div>
      </section>
    </div>
  );
}
