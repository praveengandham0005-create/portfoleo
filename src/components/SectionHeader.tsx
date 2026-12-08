import { FadeIn } from "@/components/MotionPrimitives";
import { cn } from "@/utils/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <FadeIn
      className={cn(
        "mb-12 md:mb-16",
        isCenter ? "text-center max-w-2xl mx-auto" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-4",
          "bg-white/[0.04] border border-white/10 text-cyan-300 backdrop-blur-md"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-tight">
        {title}{" "}
        {highlight ? (
          <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      ) : null}
    </FadeIn>
  );
}
