"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillCard } from "@/components/SkillCard";
import { skillCategories } from "@/data/portfolio";
import { cn } from "@/utils/cn";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools &amp; Technologies"
          highlight="I Work With"
          description="Core programming languages, analytics libraries, databases, BI tools, and web development fundamentals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const isFullWidth =
              skillCategories.length % 2 === 1 &&
              idx === skillCategories.length - 1;

            return (
              <FadeIn
                key={category.id}
                delay={idx * 0.05}
                className={cn(isFullWidth && "md:col-span-2")}
              >
                <div className="h-full rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-transparent">
                  <div className="h-full rounded-2xl bg-[#0C1120]/90 backdrop-blur-xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                          <span
                            className={cn(
                              "h-2.5 w-2.5 rounded-full",
                              category.accent === "purple"
                                ? "bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                                : "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                            )}
                          />
                          <span>{category.title}</span>
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <StaggerContainer
                      className={cn(
                        "grid gap-3.5",
                        isFullWidth
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                          : "grid-cols-1 sm:grid-cols-2"
                      )}
                    >
                      {category.skills.map((skill) => (
                        <StaggerItem key={skill.name}>
                          <SkillCard skill={skill} accent={category.accent} />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
