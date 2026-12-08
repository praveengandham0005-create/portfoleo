"use client";

import { Button } from "@/components/Button";
import { GitHubIcon } from "@/components/SocialIcons";
import type { ProjectItem } from "@/data/portfolio";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Eye, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex flex-col rounded-2xl p-[1px] bg-gradient-to-b from-white/15 via-white/8 to-transparent hover:from-purple-500/50 hover:via-cyan-400/30 hover:to-purple-500/20 transition-all duration-300"
      >
        <div className="flex flex-1 flex-col rounded-2xl bg-[#0D1222]/95 backdrop-blur-xl overflow-hidden">
          {/* Preview Image */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#090D18]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1222] via-transparent to-transparent opacity-60" />
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="rounded-full bg-[#080B14]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-cyan-300">
                {project.category}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label={`Inspect details for ${project.title}`}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#080B14]/85 backdrop-blur-md border border-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Overview</span>
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-purple-300">
                {project.metricsBadge}
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                Key Features
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Badges */}
            <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-white/[0.04] border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className="flex-1"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </Button>
              <Button
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="flex-1"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </Button>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Project Overview Modal */}
      {isModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#0D1222] border border-white/15 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  {project.category}
                </span>
                <h3
                  id={`modal-title-${project.id}`}
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close project details"
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#090D18]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Capabilities &amp; Deliverables
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-purple-500/15 border border-purple-400/25 px-3 py-1 text-xs font-medium text-purple-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              {project.isPlaceholderLinks ? (
                <p className="text-xs text-slate-400">
                  Links are configurable in{" "}
                  <code className="text-cyan-300">src/data/portfolio.ts</code>.
                </p>
              ) : null}
              <div className="flex items-center gap-3 ml-auto">
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Code</span>
                </Button>
                <Button
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
