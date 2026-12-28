import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { ProjectEntry } from "@/content/types";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { isConfiguredUrl } from "@/lib/utils";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProjectMiniDemo } from "./ProjectMiniDemo";

interface ProjectCardProps {
  project: ProjectEntry;
  locale: Locale;
  dict: Dictionary;
}

/**
 * Lightweight, scannable project card with pure-GPU animated mini-demo,
 * concise summary, direct Live Demo proof button, and GitHub link.
 */
export function ProjectCard({ project, locale, dict }: ProjectCardProps) {
  const categoryLabel = dict.projects.filters[project.category];
  const statusLabel = dict.projects.status[project.status];
  const hasGithub = isConfiguredUrl(project.links.github);
  const hasLiveDemo = isConfiguredUrl(project.links.liveDemo);
  const githubLabel = project.links.githubIsProfileFallback
    ? dict.projects.githubProfileFallback
    : dict.projects.moreOnGithub;

  const visibleTech = project.technologies.slice(0, 4);
  const extraTechCount = Math.max(0, project.technologies.length - visibleTech.length);

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl hover:-translate-y-1">
      {/* Animated mini-demo preview */}
      <Link
        href={`/${locale}/projects/${project.slug}`}
        aria-label={`${pickLocale(project.title, locale)} — ${dict.projects.viewDetails}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#38BDF8]/14 bg-[#080D18]"
      >
        <ProjectMiniDemo slug={project.slug} size="card" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent" />
        <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
          <span className="font-mono-tech rounded-full border border-[#38BDF8]/25 bg-[#090D16]/88 px-3 py-1 text-[10.5px] tracking-[0.16em] text-[#93C5FD]">
            PRJ // {project.number}
          </span>
          <StatusBadge status={project.status} label={statusLabel} />
        </div>
      </Link>

      {/* Scannable card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
          {categoryLabel}
        </p>

        <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#F3F6FC] transition-colors group-hover:text-[#93C5FD] sm:text-xl">
          <Link href={`/${locale}/projects/${project.slug}`}>
            {pickLocale(project.title, locale)}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">
          {pickLocale(project.shortDescription, locale)}
        </p>

        {/* Compact tech stack (max 4 + overflow count) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-[#38BDF8]/18 bg-[#131B2E]/85 px-2.5 py-0.5 text-[10.5px] text-[#F3F6FC]/85"
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="font-mono-tech rounded-md border border-[#38BDF8]/14 bg-[#0B1221]/80 px-2 py-0.5 text-[10.5px] text-[#94A3B8]">
              +{extraTechCount}
            </span>
          )}
        </div>

        {/* Footer CTAs: Details + Direct Live Demo & GitHub Repo */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#38BDF8]/12 pt-4">
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#F3F6FC] uppercase transition-colors hover:text-[#93C5FD]"
          >
            <span>{dict.projects.viewDetails}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#3B82F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {hasLiveDemo && (
              <a
                href={project.links.liveDemo!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.06em] text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/20"
              >
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{locale === "id" ? "Demo Live" : "Live Demo"}</span>
              </a>
            )}

            {hasGithub && (
              <a
                href={project.links.github!}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/28 bg-[#0B1221] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] text-[#93C5FD] transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]/15 hover:text-[#F3F6FC]"
              >
                <GithubIcon className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <span>{hasLiveDemo ? "GitHub" : githubLabel}</span>
                {project.links.githubPrivate && (
                  <span className="rounded-full bg-[#1E293B] px-1.5 py-0.5 text-[9px] text-[#94A3B8]">
                    {dict.projects.privateRepoBadge}
                  </span>
                )}
                <ArrowUpRight className="h-3 w-3 opacity-80" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
