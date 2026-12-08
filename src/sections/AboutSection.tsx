"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutData, educationData } from "@/data/portfolio";
import { Compass, GraduationCap, Sparkles, Target } from "lucide-react";

export function AboutSection() {
  const primaryEdu = educationData[0];

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Turning Raw Data Into"
          highlight="Actionable Clarity"
          description="An engineering graduate focused on structured data cleaning, SQL modeling, and intuitive business dashboards."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio & Education */}
          <FadeIn className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/35 via-white/10 to-cyan-400/35">
              <div className="rounded-2xl bg-[#0D1222]/90 backdrop-blur-xl p-6 sm:p-8 space-y-4">
                {aboutData.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base sm:text-[1.05rem] text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {primaryEdu ? (
                  <div className="mt-6 pt-6 border-t border-white/10 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                        Education ({primaryEdu.graduationYear})
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-white">
                        {primaryEdu.degree} — {primaryEdu.field}
                      </h3>
                      <p className="text-sm text-slate-400">
                        {primaryEdu.institution}, {primaryEdu.location}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Technical Interests & Career Goals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-md">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-white">
                    Technical Interests
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {aboutData.technicalInterests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Sparkles
                        className="h-4 w-4 shrink-0 text-purple-400 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-md">
                <div className="flex items-center gap-2.5 text-purple-300">
                  <Target className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-white">
                    Career Goals
                  </h3>
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {aboutData.careerGoals}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Statistics Cards */}
          <StaggerContainer className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {aboutData.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="group rounded-2xl bg-white/[0.03] border border-white/10 p-5 backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/[0.05] transition-all duration-200">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{stat.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
