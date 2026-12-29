"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { projectCategories, projects } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";
import type { Dictionary, Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";
import { ProjectCard } from "./ProjectCard";

interface ProjectsShowcaseProps {
  locale: Locale;
  dict: Dictionary;
}

export function ProjectsShowcase({ locale, dict }: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Section 1: Header & Filters — Sticky 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId="projects-header"
        side="right"
        locale={locale}
        initialVisible
      >
        <SectionHeader
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          subtitle={dict.projects.subtitle}
        />

        <div
          role="tablist"
          aria-label="Project categories"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {projectCategories.map((category) => {
            const selected = activeCategory === category.id;
            const label = dict.projects.filters[category.id];
            const count =
              category.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "font-mono-tech relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors",
                  selected
                    ? "border-[#B8CDE0]/40 bg-[#35577D] text-[#EDF2F7] shadow-[0_8px_18px_-10px_rgba(6,10,18,0.75)]"
                    : "border-[#B8CDE0]/20 bg-[#18253A] text-[#96A8BC] hover:border-[#8FAECA]/50 hover:text-[#EDF2F7]",
                )}
              >
                <span data-keep-light-text={selected ? "true" : undefined}>{label}</span>
                <span
                  data-keep-light-text={selected ? "true" : undefined}
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    selected
                      ? "bg-[#141E30]/60 text-[#DCE6F2]"
                      : "bg-[#141E30] text-[#B8CDE0]",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#B8CDE0]/18 bg-[#18253A] px-5 py-3.5 text-xs leading-relaxed text-[#96A8BC]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8FAECA]" aria-hidden="true" />
          <p>{dict.projects.transparencyNote}</p>
        </div>
      </ShowcaseSection>

      {/* Section 2: Projects Grid — Sticky 3D Card on LEFT */}
      <div className="mt-20 border-t border-[#B8CDE0]/14 pt-16">
        <ShowcaseSection sectionId="projects-grid" side="left" locale={locale}>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} locale={locale} dict={dict} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="surface-card rounded-2xl p-12 text-center text-sm text-[#96A8BC]">
              {dict.projects.emptyState}
            </div>
          )}
        </ShowcaseSection>
      </div>
    </div>
  );
}
