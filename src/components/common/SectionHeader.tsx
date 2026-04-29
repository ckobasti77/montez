import type { ReactNode } from "react";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
};

export function SectionHeader({
  title,
  subtitle,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-6 flex flex-col gap-5 sm:mb-8 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      <div>
        <h2 className="whitespace-pre-line font-display text-3xl font-black uppercase leading-[0.95] tracking-[0.02em] text-[#F7F7FF] drop-shadow-[0_0_22px_rgba(139,92,246,0.16)] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A8A8B8] sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
