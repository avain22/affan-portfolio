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
                    ? "border-[#3B82F6]/65 bg-[#3B82F6]/20 text-[#F3F6FC] shadow-[0_0_20px_-6px_rgba(59,130,246,0.5)]"
                    : "border-[#38BDF8]/20 bg-[#101727] text-[#94A3B8] hover:border-[#3B82F6]/45 hover:text-[#F3F6FC]",
                )}
              >
                <span>{label}</span>
                <span className="rounded-full bg-[#090D16] px-1.5 py-0.5 text-[10px] text-[#93C5FD]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#38BDF8]/18 bg-[#101727] px-5 py-3.5 text-xs leading-relaxed text-[#94A3B8]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
          <p>{dict.projects.transparencyNote}</p>
        </div>
      </ShowcaseSection>

      {/* Section 2: Projects Grid — Sticky 3D Card on LEFT */}
      <div className="mt-20 border-t border-[#38BDF8]/14 pt-16">
        <ShowcaseSection sectionId="projects-grid" side="left" locale={locale}>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} locale={locale} dict={dict} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="surface-card rounded-2xl p-12 text-center text-sm text-[#94A3B8]">
              {dict.projects.emptyState}
            </div>
          )}
        </ShowcaseSection>
      </div>
    </div>
  );
}
