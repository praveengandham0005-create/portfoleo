"use client";

import type { SkillItem } from "@/data/portfolio";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import {
  BarChart3,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  FileSpreadsheet,
  Globe,
  Layers,
  LineChart,
  Palette,
  Server,
  Sigma,
  Table2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<SkillItem["iconKey"], LucideIcon> = {
  python: Code2,
  java: Coffee,
  sql: Database,
  pandas: Table2,
  numpy: Sigma,
  matplotlib: LineChart,
  mysql: Server,
  snowflake: Cloud,
  powerbi: BarChart3,
  excel: FileSpreadsheet,
  html: Globe,
  css: Palette,
  javascript: Braces,
  springboot: Layers,
};

interface SkillCardProps {
  skill: SkillItem;
  accent: "purple" | "cyan";
}

export function SkillCard({ skill, accent }: SkillCardProps) {
  const Icon = iconMap[skill.iconKey];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "group relative rounded-xl p-4 bg-white/[0.03] border border-white/10 backdrop-blur-md",
        "transition-colors duration-200",
        accent === "purple"
          ? "hover:border-purple-400/50 hover:bg-purple-500/[0.06]"
          : "hover:border-cyan-400/50 hover:bg-cyan-500/[0.06]"
      )}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105",
            accent === "purple"
              ? "bg-purple-500/15 border-purple-400/25 text-purple-300"
              : "bg-cyan-500/15 border-cyan-400/25 text-cyan-300"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm sm:text-base font-semibold text-white tracking-tight">
            {skill.name}
          </h4>
          <p className="mt-0.5 text-xs text-slate-400 leading-snug">
            {skill.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
