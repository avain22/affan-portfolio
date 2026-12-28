import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, ExternalLink } from "lucide-react";
import { achievements } from "@/content/achievements";
import { projects } from "@/content/projects";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl, withBasePath } from "@/lib/utils";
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

  const proofMetrics =
    locale === "id"
      ? [
          { value: "Juara 1", label: "TOP 1 Mini Paper FORTRAN '26" },
          { value: "98,5%", label: "Akurasi 4-Bin AI (ONNX Web)" },
          { value: "8 / 8", label: "Proyek Selesai & Teruji" },
          { value: "5 Live", label: "Demo Web Interaktif Publik" },
        ]
      : [
          { value: "1st Place", label: "TOP 1 Mini Paper FORTRAN '26" },
          { value: "98.5%", label: "4-Bin AI Accuracy (ONNX Web)" },
          { value: "8 / 8", label: "Completed & Tested Builds" },
          { value: "5 Live", label: "Interactive Public Web Demos" },
        ];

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
      {/* Section 2: Proof Metrics & Achievements/Certificates — Sticky 3D Card on LEFT */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-pillars" side="left" locale={locale}>
            {/* Scannable Proof Strip — Real Results First, Zero Fluff */}
            <Reveal>
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {proofMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="surface-card rounded-2xl p-4 sm:p-5"
                  >
                    <p className="font-display text-xl font-bold tracking-tight text-[#38BDF8] sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-[#94A3B8]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Verified Achievements, Certificates & Live Proof */}
            <div className="mt-10">
              <Reveal>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <p className="font-mono-tech text-xs tracking-[0.2em] text-[#38BDF8] uppercase">
                    {locale === "id"
                      ? "Prestasi, Sertifikat & Bukti Karya"
                      : "Achievements, Certificates & Proof"}
                  </p>
                </div>
                <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-[#F3F6FC] sm:text-3xl">
                  {locale === "id"
                    ? "Hasil Nyata yang Bisa Langsung Diuji."
                    : "Verified Results You Can Test Live."}
                </h2>
              </Reveal>

              <div className="mt-6 grid gap-4">
                {achievements.map((item, idx) => {
                  const hasProof = isConfiguredUrl(item.proofUrl ?? null);
                  const hasSecondary = isConfiguredUrl(item.secondaryUrl ?? null);

                  return (
                    <Reveal key={item.id} delay={idx * 0.06}>
                      <article className="surface-card rounded-2xl p-5 sm:p-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono-tech rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#38BDF8] uppercase">
                                {pickLocale(item.badge, locale)}
                              </span>
                              <span className="font-mono-tech text-[11px] text-[#94A3B8]">
                                {item.period}
                              </span>
                            </div>

                            <h3 className="font-display mt-2 text-base font-bold text-[#F3F6FC] sm:text-lg">
                              {pickLocale(item.title, locale)}
                            </h3>
                            <p className="font-mono-tech mt-1 text-[11px] text-[#93C5FD]">
                              {pickLocale(item.highlightMetric, locale)}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                              {pickLocale(item.summary, locale)}
                            </p>
                          </div>

                          {item.certificateImage && (
                            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-[#38BDF8]/25 bg-[#090D16] sm:w-36">
                              <Image
                                src={withBasePath(item.certificateImage)}
                                alt={pickLocale(item.title, locale)}
                                fill
                                sizes="144px"
                                className="object-cover"
                              />
                            </div>
                          )}
                        </div>

                        {(hasProof || hasSecondary) && (
                          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#38BDF8]/12 pt-3.5">
                            {hasProof && (
                              <a
                                href={item.proofUrl!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[10.5px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20"
                              >
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                <span>
                                  {item.proofLabel
                                    ? pickLocale(item.proofLabel, locale)
                                    : "Live Demo"}
                                </span>
                              </a>
                            )}

                            {hasSecondary && (
                              <a
                                href={item.secondaryUrl!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-medium text-[#93C5FD] transition-colors hover:text-[#F3F6FC]"
                              >
                                <span>
                                  {item.secondaryLabel
                                    ? pickLocale(item.secondaryLabel, locale)
                                    : "GitHub"}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </ShowcaseSection>
        </div>
      </section>

      {/* Section 3: Selected Work — Sticky 3D Card on RIGHT */}
      <section className="border-t border-[#38BDF8]/12 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-projects" side="right" locale={locale}>
            <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                  {dict.home.featuredProjectsEyebrow}
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-[#F3F6FC] sm:text-4xl">
                  {dict.home.featuredProjectsTitle}
                </h2>
              </div>
              <MagneticButton href={`/${locale}/projects`} variant="secondary" size="md">
                <span>{dict.home.viewAllProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </Reveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {featured.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.08}>
                  <ProjectCard project={project} locale={locale} dict={dict} />
                </Reveal>
              ))}
            </div>
          </ShowcaseSection>
        </div>
      </section>

      {/* Section 4: Explore Further — Sticky 3D Card on LEFT */}
      <section className="border-t border-[#38BDF8]/12 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-explore" side="left" locale={locale}>
            <Reveal>
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
                {dict.home.quickLinksEyebrow}
              </p>
              <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-[#F3F6FC] sm:text-3xl">
                {dict.home.quickLinksTitle}
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {directoryItems.map((item, idx) => (
                <Reveal key={item.href} delay={idx * 0.05}>
                  <Link
                    href={item.href}
                    className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6"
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
                    <div className="mt-6">
                      <h3 className="font-display text-lg font-semibold text-[#F3F6FC]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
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
      <section className="border-t border-[#38BDF8]/12 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ShowcaseSection sectionId="home-contact" side="right" locale={locale}>
            <Reveal>
              <div
                className="glass-panel relative overflow-hidden rounded-3xl px-7 py-10 sm:px-11 lg:py-14"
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
                  <div className="mt-7">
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
