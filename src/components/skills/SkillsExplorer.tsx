import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { currentlyLearning, skillCategories } from "@/content/skills";
import { getProjectsBySlugs } from "@/content/projects";
import type { SkillCategory, SkillStage } from "@/content/types";
import { pickLocale, type Dictionary, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ShowcaseSection } from "@/components/layout/ShowcaseSection";

interface SkillsExplorerProps {
  locale: Locale;
  dict: Dictionary;
}

const stageBadgeClasses: Record<SkillStage, string> = {
  foundational: "border-[#94A3B8]/28 bg-[#131B2E] text-[#94A3B8]",
  developing: "border-[#38BDF8]/36 bg-[#3B82F6]/14 text-[#93C5FD]",
  practical: "border-[#3B82F6]/50 bg-[#3B82F6]/22 text-[#F3F6FC]",
  exploring: "border-cyan-300/30 bg-cyan-400/12 text-cyan-200",
};

function SkillCategoryBlock({
  category,
  locale,
  dict,
  delay,
}: {
  category: SkillCategory;
  locale: Locale;
  dict: Dictionary;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#38BDF8]/14 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[#3B82F6]">
              DOMAIN // {category.code}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#F3F6FC]">
              {pickLocale(category.title, locale)}
            </h2>
          </div>
          <p className="max-w-xl text-sm text-[#94A3B8]">
            {pickLocale(category.description, locale)}
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {category.items.map((skill) => {
            const relatedProjects = getProjectsBySlugs(skill.relatedProjectSlugs);
            const stageLabel = dict.skills.stages[skill.stage];

            return (
              <div
                key={skill.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#38BDF8]/16 bg-[#090D16]/75 p-5 transition-colors hover:border-[#3B82F6]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-[#F3F6FC]">
                      {pickLocale(skill.name, locale)}
                    </h3>
                    <span
                      className={cn(
                        "font-mono-tech shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase",
                        stageBadgeClasses[skill.stage],
                      )}
                    >
                      {stageLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {pickLocale(skill.note, locale)}
                  </p>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="mt-5 border-t border-[#38BDF8]/12 pt-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#94A3B8]/80 uppercase">
                      {dict.skills.relatedProjects}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/${locale}/projects/${project.slug}`}
                          className="group inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/25 bg-[#131B2E]/80 px-2.5 py-1 text-xs text-[#93C5FD] transition-colors hover:border-[#3B82F6] hover:text-[#F3F6FC]"
                        >
                          <span>{pickLocale(project.title, locale)}</span>
                          <ArrowUpRight
                            className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}

export function SkillsExplorer({ locale, dict }: SkillsExplorerProps) {
  const coreCategories = skillCategories.slice(0, 2);
  const secondaryCategories = skillCategories.slice(2);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-8">
      {/* Section 1: Core Tech — Sticky 3D Card on RIGHT */}
      <ShowcaseSection
        sectionId="skills-core"
        side="right"
        locale={locale}
        initialVisible
      >
        <Reveal>
          <SectionHeader
            eyebrow={dict.skills.eyebrow}
            title={dict.skills.title}
            subtitle={dict.skills.subtitle}
          />
        </Reveal>

        <div className="mt-14 space-y-10">
          {coreCategories.map((category, idx) => (
            <SkillCategoryBlock
              key={category.id}
              category={category}
              locale={locale}
              dict={dict}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </ShowcaseSection>

      {/* Section 2: Analytics, Web & Professional — Sticky 3D Card on LEFT */}
      <div className="mt-20 border-t border-[#38BDF8]/14 pt-16">
        <ShowcaseSection sectionId="skills-data-web" side="left" locale={locale}>
          <div className="space-y-10">
            {secondaryCategories.map((category, idx) => (
              <SkillCategoryBlock
                key={category.id}
                category={category}
                locale={locale}
                dict={dict}
                delay={idx * 0.05}
              />
            ))}
          </div>
        </ShowcaseSection>
      </div>

      {/* Section 3: Currently Learning — Sticky 3D Card on RIGHT */}
      <div className="mt-20 border-t border-[#38BDF8]/14 pt-16">
        <ShowcaseSection sectionId="skills-learning" side="right" locale={locale}>
          <Reveal delay={0.08}>
            <section
              className="glass-panel relative overflow-hidden rounded-3xl border border-[#3B82F6]/32 p-7 sm:p-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 92% 15%, rgba(59,130,246,0.18) 0%, rgba(14,21,36,0) 48%)",
              }}
            >
              <div className="relative">
                <p className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#38BDF8] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.skills.currentlyLearningEyebrow}</span>
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold text-[#F3F6FC] sm:text-3xl">
                  {dict.skills.currentlyLearningTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {dict.skills.currentlyLearningSubtitle}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {currentlyLearning.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#38BDF8]/18 bg-[#090D16]/76 p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                        <h3 className="font-display text-base font-semibold text-[#F3F6FC]">
                          {pickLocale(item.name, locale)}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {pickLocale(item.focus, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>
        </ShowcaseSection>
      </div>
    </div>
  );
}
