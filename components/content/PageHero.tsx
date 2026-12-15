import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  meta?: ReactNode;
  children?: ReactNode;
}

/** Shared page header that keeps every content page visually consistent. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  meta,
  children,
}: PageHeroProps) {
  return (
    <section className="hero-surface border-b border-[#e6e4eb]">
      <div className="container-page pb-10 pt-6 sm:pb-12 sm:pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <p className="eyebrow mt-6">{eyebrow}</p>
        <h1 className="mt-2.5 max-w-3xl text-[2rem] font-bold leading-[1.12] tracking-[-0.035em] text-[#17151c] sm:text-[2.6rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#5f5a68] sm:text-lg sm:leading-8">
          {description}
        </p>
        {meta ? (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#67626f]">
            {meta}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
