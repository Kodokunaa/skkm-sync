import type { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function SectionTitle({ title, subtitle, children, className }: SectionTitleProps) {
  return (
    <div className={`mb-6 max-w-4xl ${className ?? ""}`}>
      <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-2 text-sm text-slate-700 dark:text-zinc-300 sm:text-base">{subtitle}</p> : null}
      {children}
    </div>
  );
}
