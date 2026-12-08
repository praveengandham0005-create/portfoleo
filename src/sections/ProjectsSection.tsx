"use client";

import { StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { projectsData } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Data Analytics &"
          highlight="BI Showcase"
          description="Practical projects spanning interactive Power BI dashboards, Snowflake SQL modeling, and Python exploratory data analysis."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project) => (
            <StaggerItem key={project.id} className="flex">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
