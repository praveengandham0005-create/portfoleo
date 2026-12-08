import { cn } from "@/utils/cn";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ActionButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-500 text-white shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)] hover:shadow-[0_0_32px_-2px_rgba(34,211,238,0.65)] hover:brightness-110 border border-white/15",
  secondary:
    "bg-white/[0.05] text-slate-100 border border-white/12 hover:bg-white/[0.1] hover:border-cyan-400/40 backdrop-blur-md",
  outline:
    "bg-transparent text-slate-100 border border-purple-500/40 hover:border-cyan-400/70 hover:bg-purple-500/10",
  ghost:
    "bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs sm:text-sm rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3 text-sm sm:text-base rounded-xl gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B14] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
