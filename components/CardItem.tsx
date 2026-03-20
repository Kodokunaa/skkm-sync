import type { ReactNode } from "react";

interface CardItemProps {
  image?: string;
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function CardItem({ image, title, subtitle, description, badge, children, className = "", onClick }: CardItemProps) {
  return (
    <article
      onClick={onClick}
      className={`group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-[#111] p-4 shadow-[0_0_30px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_-20px_rgba(0,0,0,0.6)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_10px_25px_-10px_rgba(0,0,0,0.8)] ${className}`}
    >
      {image ? (
        <div className="relative mb-4 h-48 overflow-hidden rounded-xl bg-slate-200 dark:bg-zinc-900"> 
          <img src={image} alt={title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        </div>
      ) : null}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
        {badge ? <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">{badge}</span> : null}
      </div>
      {subtitle ? <p className="text-sm text-slate-700 dark:text-zinc-300">{subtitle}</p> : null}
      {description ? <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{description}</p> : null}
      {children}
    </article>
  );
}
