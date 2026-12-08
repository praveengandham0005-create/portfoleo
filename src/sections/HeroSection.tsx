"use client";

import { Button } from "@/components/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { ProfileVisual } from "@/components/ProfileVisual";
import { siteConfig } from "@/data/portfolio";
import { useTypewriter } from "@/hooks/useTypewriter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";

export function HeroSection() {
  const animatedRole = useTypewriter({
    words: siteConfig.roleTitles,
    typingSpeedMs: 65,
    deletingSpeedMs: 38,
    pauseDurationMs: 1700,
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle Animated Gradient Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.32, 0.45, 0.32],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-purple-600/30 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.25, 0.38, 0.25],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute top-1/4 -right-24 h-[380px] w-[380px] rounded-full bg-cyan-500/25 blur-[120px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.08),transparent_55%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{siteConfig.availabilityBadge}</span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
                {siteConfig.name}
              </span>
            </h1>

            {/* Animated Professional Titles */}
            <div
              className="mt-4 flex items-center gap-2 text-xl sm:text-2xl font-semibold text-slate-200 min-h-[2.25rem]"
              aria-live="polite"
            >
              <span className="text-cyan-400 font-mono">&gt;</span>
              <span>{animatedRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-6 w-[2px] bg-cyan-400 animate-pulse"
              />
            </div>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
              {siteConfig.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="#projects" variant="primary" size="lg">
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                variant="secondary"
                size="lg"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </Button>

              <Button href="#contact" variant="outline" size="lg">
                <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
                <span>Contact Me</span>
              </Button>
            </div>

            {/* Social Icons & Location */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Gandham GitHub"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-purple-400/50 hover:text-white transition-colors"
                >
                  <GitHubIcon className="h-4 w-4 text-purple-300" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Gandham LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-cyan-300" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Developer Visual */}
          <div className="lg:col-span-5">
            <ProfileVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
