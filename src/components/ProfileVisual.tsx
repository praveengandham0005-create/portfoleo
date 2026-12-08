"use client";

import { siteConfig } from "@/data/portfolio";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { BarChart3, Code2, Database, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";

type TabKey = "python" | "sql";

const codeSnippets: Record<
  TabKey,
  { filename: string; lines: { text: string; tone: "muted" | "purple" | "cyan" | "white" }[] }
> = {
  python: {
    filename: "eda_pipeline.py",
    lines: [
      { text: "import pandas as pd", tone: "purple" },
      { text: "import numpy as np", tone: "purple" },
      { text: "", tone: "muted" },
      { text: "df = pd.read_csv('sales_data.csv')", tone: "white" },
      { text: "clean_df = df.drop_duplicates().dropna()", tone: "cyan" },
      { text: "kpis = clean_df.groupby('city')['revenue'].sum()", tone: "white" },
      { text: "# Output: 10,000+ validated records ready for BI", tone: "muted" },
    ],
  },
  sql: {
    filename: "snowflake_model.sql",
    lines: [
      { text: "WITH monthly_revenue AS (", tone: "purple" },
      { text: "  SELECT DATE_TRUNC('month', order_date) AS month,", tone: "white" },
      { text: "         SUM(amount) AS total_revenue", tone: "cyan" },
      { text: "  FROM fact_orders", tone: "white" },
      { text: "  GROUP BY 1", tone: "white" },
      { text: ")", tone: "purple" },
      { text: "SELECT * FROM monthly_revenue ORDER BY month;", tone: "cyan" },
    ],
  },
};

export function ProfileVisual() {
  const [activeTab, setActiveTab] = useState<TabKey>("python");
  const snippet = codeSnippets[activeTab];

  return (
    <div className="relative mx-auto w-full max-w-[490px]">
      {/* Ambient glow behind visual */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-600/25 via-transparent to-cyan-500/25 blur-2xl"
      />

      {/* Main Glassmorphic Developer Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/50 via-white/10 to-cyan-400/50 shadow-2xl"
      >
        <div className="rounded-2xl bg-[#0C1020]/95 backdrop-blur-xl p-5 sm:p-6">
          {/* Header Strip */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 text-white font-bold text-base shadow-lg">
                {siteConfig.shortName}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0C1020]"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-slate-400">
                  Data Analytics &amp; Python Workspace
                </p>
              </div>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>B.Tech ECE</span>
            </div>
          </div>

          {/* Interactive Code Switcher */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-lg bg-white/[0.04] p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab("python")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  activeTab === "python"
                    ? "bg-purple-500/25 text-purple-200 border border-purple-400/30"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Python EDA</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("sql")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  activeTab === "sql"
                    ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/30"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Snowflake SQL</span>
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
              {snippet.filename}
            </span>
          </div>

          {/* Terminal Code Area */}
          <div className="mt-3 rounded-xl bg-[#070A12] border border-white/8 p-4 font-mono text-xs leading-relaxed overflow-x-auto">
            <div className="flex items-center gap-1.5 mb-3 text-slate-500 text-[11px]">
              <Terminal className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              <span>{snippet.filename}</span>
            </div>
            <div className="space-y-1">
              {snippet.lines.map((line, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="select-none text-slate-600 w-4 text-right">
                    {idx + 1}
                  </span>
                  <span
                    className={cn(
                      "whitespace-pre",
                      line.tone === "purple" && "text-purple-300",
                      line.tone === "cyan" && "text-cyan-300",
                      line.tone === "white" && "text-slate-200",
                      line.tone === "muted" && "text-slate-500"
                    )}
                  >
                    {line.text || " "}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mini BI Output Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Pipeline
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Raw → Insight
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                BI Stack
              </p>
              <p className="mt-1 text-sm font-semibold text-cyan-300">
                Power BI • SQL
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Focus
                </p>
                <BarChart3 className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm font-semibold text-purple-300">
                EDA &amp; KPIs
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
