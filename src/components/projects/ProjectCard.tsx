import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
 * Lightweight Server/CSS-accelerated project card with a bespoke pure-GPU
 * animated mini-demo and a direct "More on GitHub" CTA link.
 */
export function ProjectCard({ project, locale, dict }: ProjectCardProps) {
  const categoryLabel = dict.projects.filters[project.category];
  const statusLabel = dict.projects.status[project.status];
  const hasGithub = isConfiguredUrl(project.links.github);
  const githubLabel = project.links.githubIsProfileFallback
    ? dict.projects.githubProfileFallback
    : dict.projects.moreOnGithub;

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

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
          {categoryLabel}
        </p>

        <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#F3F6FC] transition-colors group-hover:text-[#93C5FD] sm:text-2xl">
          <Link href={`/${locale}/projects/${project.slug}`}>
            {pickLocale(project.title, locale)}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">
          {pickLocale(project.shortDescription, locale)}
        </p>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-[#38BDF8]/18 bg-[#131B2E]/85 px-2.5 py-1 text-[11px] text-[#F3F6FC]/85"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer CTAs: Details + Direct GitHub Repo Link */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#38BDF8]/12 pt-5">
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#F3F6FC] uppercase transition-colors hover:text-[#93C5FD]"
          >
            <span>{dict.projects.viewDetails}</span>
            <ArrowUpRight
              className="h-4 w-4 text-[#3B82F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          {hasGithub && (
            <a
              href={project.links.github!}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/28 bg-[#0B1221] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] text-[#93C5FD] transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]/15 hover:text-[#F3F6FC]"
            >
              <GithubIcon className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>{githubLabel}</span>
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
    </article>
  );
}
