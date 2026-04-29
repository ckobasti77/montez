import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type GlowButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "outline" | "filled";
  compact?: boolean;
};

const baseClasses =
  "group inline-flex items-center justify-center gap-2 rounded-xl border font-tech font-bold uppercase tracking-[0.08em] text-white transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300";

const variantClasses = {
  outline:
    "border-[#D4AF37]/55 bg-[#050509]/60 shadow-[0_0_24px_rgba(212,175,55,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#F5D76E]/80 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(139,92,246,0.2),0_0_24px_rgba(212,175,55,0.2)]",
  filled:
    "border-violet-300/40 bg-gradient-to-r from-violet-700 via-fuchsia-600 to-violet-600 shadow-[0_0_34px_rgba(139,92,246,0.36),inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-[#F5D76E]/70 hover:shadow-[0_0_38px_rgba(168,85,247,0.48),0_0_22px_rgba(212,175,55,0.2)]",
};

export function GlowButton({
  children,
  className = "",
  href,
  variant = "outline",
  compact = false,
}: GlowButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${
    compact ? "min-h-11 px-4 text-[0.68rem]" : "min-h-12 px-5 text-[0.72rem] sm:px-6"
  } ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 transition group-hover:translate-x-1" />
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}
