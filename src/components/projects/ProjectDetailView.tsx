import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { ProjectEntry } from "@/content/types";
import { pickLocale, pickLocaleList, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";
import { ProjectMiniDemo } from "./ProjectMiniDemo";

interface ProjectDetailViewProps {
  project: ProjectEntry;
  nextProject: ProjectEntry;
  locale: Locale;
  dict: Dictionary;
}

export function ProjectDetailView({
  project,
  nextProject,
  locale,
  dict,
}: ProjectDetailViewProps) {
  const statusLabel = dict.projects.status[project.status];
  const categoryLabel = dict.projects.filters[project.category];
  const hasGithub = isConfiguredUrl(project.links.github);
  const hasLiveDemo = isConfiguredUrl(project.links.liveDemo);
  const githubCtaLabel = project.links.githubIsProfileFallback
    ? dict.projects.githubProfileFallback
    : dict.projects.moreOnGithubFull;
  const results = project.details.results
    ? pickLocaleList(project.details.results, locale)
    : null;

  return (
    <article className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Section 1: Overview, Problem, Objectives, Proposed Solution — Sticky 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId={`project-detail:${project.slug}:overview`}
        side="right"
        locale={locale}
        initialVisible
      >
        <Link
          href={`/${locale}/projects`}
          className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#96A8BC] uppercase transition-colors hover:text-[#B8CDE0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.projects.detail.backToProjects}</span>
        </Link>

        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
              PRJ // {project.number} · {categoryLabel}
            </span>
            <StatusBadge status={project.status} label={statusLabel} />
          </div>

          <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#EDF2F7] sm:text-5xl">
            {pickLocale(project.title, locale)}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#96A8BC] sm:text-lg">
            {pickLocale(project.shortDescription, locale)}
          </p>

          {(hasGithub || hasLiveDemo) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hasGithub && (
                <MagneticButton
                  href={project.links.github!}
                  external
                  variant="primary"
                  size="md"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{githubCtaLabel}</span>
                  {project.links.githubPrivate && (
                    <span className="font-mono-tech rounded-full bg-[#141E30]/55 px-2 py-0.5 text-[10px]">
                      {dict.projects.privateRepoBadge}
                    </span>
                  )}
                </MagneticButton>
              )}
              {hasLiveDemo && (
                <MagneticButton
                  href={project.links.liveDemo!}
                  external
                  variant="secondary"
                  size="md"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.projects.detail.liveDemo}</span>
                </MagneticButton>
              )}
            </div>
          )}
        </Reveal>

        {project.verificationNotice && (
          <Reveal delay={0.05} className="mt-8">
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-300/35 bg-amber-400/10 p-5 text-sm text-amber-100">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <div>
                <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-amber-200 uppercase">
                  {dict.projects.detail.verificationNoticeTitle}
                </p>
                <p className="mt-1 text-amber-100/85">
                  {pickLocale(project.verificationNotice, locale)}
                </p>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={0.08} className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#B8CDE0]/22 bg-[#111A2B]">
            <ProjectMiniDemo slug={project.slug} size="hero" />
            <span
              data-keep-light-text="true"
              className="font-mono-tech pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#B8CDE0]/28 bg-[#141E30]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#DCE6F2] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8FAECA]" />
              {dict.projects.miniDemoLabel}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-8">
          <div className="glass-panel grid gap-4 rounded-2xl p-6 sm:grid-cols-3">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#96A8BC] uppercase">
                {dict.projects.detail.categoryLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#EDF2F7]">{categoryLabel}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#96A8BC] uppercase">
                {dict.projects.detail.statusLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#B8CDE0]">{statusLabel}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#96A8BC] uppercase">
                {dict.projects.detail.stackLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#EDF2F7]">
                {project.technologies.join(" · ")}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-8">
          <Reveal>
            <section className="surface-card rounded-2xl p-7 sm:p-8">
              <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                {dict.projects.detail.sections.overview}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#EDF2F7]/90">
                {pickLocale(project.details.overview, locale)}
              </p>
            </section>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <section className="surface-card h-full rounded-2xl p-7">
                <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                  {dict.projects.detail.sections.problem}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#96A8BC] sm:text-base">
                  {pickLocale(project.details.problemStatement, locale)}
                </p>
              </section>
            </Reveal>

            <Reveal delay={0.08}>
              <section className="surface-card h-full rounded-2xl p-7">
                <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                  {dict.projects.detail.sections.objectives}
                </h2>
                <ul className="mt-4 space-y-3">
                  {pickLocaleList(project.details.objectives, locale).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#96A8BC]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35577D]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </div>

          <Reveal>
            <section className="surface-card rounded-2xl p-7 sm:p-8">
              <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                {dict.projects.detail.sections.solution}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#96A8BC]">
                {pickLocale(project.details.proposedSolution, locale)}
              </p>
            </section>
          </Reveal>
        </div>
      </ShowcaseSection>

      {/* Section 2: Technical Approach, Stack, Implementation, Results, Lessons — Sticky 3D Card on LEFT */}
      <div className="mt-20 border-t border-[#B8CDE0]/14 pt-16">
        <ShowcaseSection
          sectionId={`project-detail:${project.slug}:architecture`}
          side="left"
          locale={locale}
        >
          <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-12">
              <Reveal className="md:col-span-8">
                <section className="surface-card h-full rounded-2xl p-7">
                  <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                    {dict.projects.detail.sections.approach}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {pickLocaleList(project.details.technicalApproach, locale).map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#96A8BC]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8FAECA]" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={0.08} className="md:col-span-4">
                <section className="surface-card h-full rounded-2xl p-7">
                  <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                    {dict.projects.detail.sections.stack}
                  </h2>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg border border-[#B8CDE0]/24 bg-[#35577D]/30 px-3 py-1.5 text-xs text-[#DCE6F2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>

            <Reveal>
              <section className="surface-card rounded-2xl p-7 sm:p-8">
                <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                  {dict.projects.detail.sections.implementation}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#96A8BC] sm:text-base">
                  {pickLocale(project.details.implementation, locale)}
                </p>
              </section>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <section className="surface-card h-full rounded-2xl p-7">
                  <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                    {dict.projects.detail.sections.results}
                  </h2>
                  {results && results.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {results.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#96A8BC]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8EC5AE]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm leading-relaxed text-[#96A8BC] italic">
                      {dict.projects.detail.resultsUnavailable}
                    </p>
                  )}
                </section>
              </Reveal>

              <Reveal delay={0.08}>
                <section className="surface-card h-full rounded-2xl p-7">
                  <h2 className="font-mono-tech text-xs tracking-[0.2em] text-[#8FAECA] uppercase">
                    {dict.projects.detail.sections.lessons}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {pickLocaleList(project.details.lessonsLearned, locale).map((lesson) => (
                      <li
                        key={lesson}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#96A8BC]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8FAECA]" aria-hidden="true" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#B8CDE0]/14 pt-10 sm:flex-row sm:items-center">
              <MagneticButton
                href={`/${locale}/contact?project=${encodeURIComponent(pickLocale(project.title, locale))}`}
                variant="secondary"
                size="md"
              >
                <span>{dict.projects.detail.discussProject}</span>
              </MagneticButton>

              <Link
                href={`/${locale}/projects/${nextProject.slug}`}
                className="surface-card group inline-flex items-center gap-3 rounded-2xl px-5 py-3.5"
              >
                <div className="text-right">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#96A8BC] uppercase">
                    {dict.projects.detail.nextProject}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#EDF2F7] group-hover:text-[#B8CDE0]">
                    {pickLocale(nextProject.title, locale)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#8FAECA] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ShowcaseSection>
      </div>
    </article>
  );
}
