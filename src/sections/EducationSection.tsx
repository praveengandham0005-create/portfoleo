"use client";

import { FadeIn } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { educationData } from "@/data/portfolio";
import { Briefcase, Calendar, GraduationCap, MapPin, Sparkles } from "lucide-react";

export function EducationSection() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Academic Timeline &"
          highlight="Career Readiness"
          description="Grounded in engineering academics and strengthened through self-directed analytics and development projects."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-2 bottom-2 w-px bg-gradient-to-b from-purple-500 via-cyan-400 to-transparent"
          />

          <div className="space-y-8">
            {/* Education Timeline Entries */}
            {educationData.map((edu, index) => (
              <FadeIn key={edu.id} delay={index * 0.08}>
                <div className="relative pl-14 sm:pl-20">
                  {/* Timeline Node */}
                  <div className="absolute left-0 sm:left-2 top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] ring-4 ring-[#080B14]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/40 via-white/10 to-cyan-400/30">
                    <div className="rounded-2xl bg-[#0D1222]/90 backdrop-blur-xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 px-3 py-1 text-xs font-medium text-purple-200">
                          Education
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{edu.graduationYear}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-white">
                        {edu.degree} — {edu.field}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                        <span className="font-medium text-cyan-200">
                          {edu.institution}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {edu.location}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-slate-300">
                        {edu.academicDetails}
                      </p>

                      {edu.highlights.length > 0 ? (
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                          {edu.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-400"
                            >
                              <Sparkles
                                className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}

            {/* Honest Entry-Level Readiness Card (no fabricated employment) */}
            <FadeIn delay={0.14}>
              <div className="relative pl-14 sm:pl-20">
                <div className="absolute left-0 sm:left-2 top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] border border-cyan-400/40 text-cyan-300 ring-4 ring-[#080B14]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-7 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-1 text-xs font-medium text-cyan-200">
                      Entry-Level Availability
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Fresher / Graduate
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg sm:text-xl font-bold text-white">
                    Aspiring Data Analyst &amp; Python Developer
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Currently focused on building production-style analytics
                    portfolios—cleaning multi-thousand-row datasets in Python,
                    designing relational &amp; Snowflake schemas, and developing
                    interactive Power BI and Excel dashboards. Actively seeking
                    full-time entry-level or internship opportunities.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
