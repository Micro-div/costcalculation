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
    <section className="hero-surface relative overflow-hidden border-b border-[#ece9f1]">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-7 sm:pb-16 sm:pt-10">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[#6b56d8]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-[2.2rem] font-bold leading-[1.08] tracking-[-0.05em] text-[#19171f] sm:text-[3rem] lg:text-[3.4rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#625d6a] sm:text-lg sm:leading-8">
          {description}
        </p>
        {meta ? (
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#77727e]">
            {meta}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
