"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import {
  achievementCategoryNotes,
  achievementsData,
  type AchievementCategory,
} from "@/data/portfolio";
import { cn } from "@/utils/cn";
import { Award, BookOpen, ExternalLink, Trophy, Wrench } from "lucide-react";
import { useState } from "react";

const categories: Array<"All" | AchievementCategory> = [
  "All",
  "Technical Certifications",
  "Online Courses",
  "Workshops",
  "Academic Achievements",
];

const categoryIconMap: Record<AchievementCategory, typeof Award> = {
  "Technical Certifications": Award,
  "Online Courses": BookOpen,
  Workshops: Wrench,
  "Academic Achievements": Trophy,
};

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AchievementCategory
  >("All");

  const filteredItems =
    selectedCategory === "All"
      ? achievementsData
      : achievementsData.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements & Certifications"
          title="Verified Learning &"
          highlight="Credentials"
          description="Certifications, technical training, workshops, and academic milestones—configured cleanly in data files with zero fabricated credentials."
        />

        {/* Category Filter Pills */}
        <FadeIn className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer border",
                  active
                    ? "bg-gradient-to-r from-purple-600/30 to-cyan-500/30 border-cyan-400/50 text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.45)]"
                    : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:border-white/20"
                )}
              >
                {category}
              </button>
            );
          })}
        </FadeIn>

        {filteredItems.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const Icon = categoryIconMap[item.category];
              return (
                <StaggerItem key={item.id}>
                  <div className="h-full flex flex-col rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-transparent hover:from-purple-500/40 hover:to-cyan-400/40 transition-all duration-300">
                    <div className="flex flex-1 flex-col rounded-2xl bg-[#0D1222]/90 backdrop-blur-xl p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-cyan-500/15 border border-cyan-400/25 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                          {item.status}
                        </span>
                      </div>

                      <p className="mt-4 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {item.category}
                      </p>

                      <h3 className="mt-1.5 text-lg font-bold text-white leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-purple-300">
                        {item.issuer}
                      </p>

                      <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">
                        {item.description}
                      </p>

                      {item.credentialUrl ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                        >
                          <span>View Credential</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        ) : (
          <FadeIn>
            <div className="mx-auto max-w-xl rounded-2xl bg-white/[0.03] border border-dashed border-white/15 p-8 text-center">
              <p className="text-base font-semibold text-white">
                No {selectedCategory} added yet
              </p>
              <p className="mt-2 text-sm text-slate-400">
                {selectedCategory !== "All"
                  ? achievementCategoryNotes[selectedCategory]
                  : ""}{" "}
                Add entries anytime in{" "}
                <code className="text-cyan-300">src/data/portfolio.ts</code>.
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
