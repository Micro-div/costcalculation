"use client";

import { useEffect, type ReactNode } from "react";
import { Icon } from "@/components/common/Icon";

const title = "Know what your project should cost.";

/**
 * Hero copy plus the estimator slot. Dispatches `costcalc:hero-title-done`
 * on mount so the chat launcher can settle without waiting for the heading.
 */
export function HeroIntro({ estimator }: { estimator: ReactNode }) {
  useEffect(() => {
    window.dispatchEvent(new Event("costcalc:hero-title-done"));
  }, []);

  return (
    <section className="hero-surface relative border-b border-[#e6e4eb]">
      <div className="container-page grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:py-16">
        <div className="min-w-0 max-w-xl">
          <div className="badge border border-[#ded9f4] bg-white text-[#5743b8]">
            <Icon name="sparkles" className="h-3.5 w-3.5 text-[#6754e7]" />
            AI-assisted project costing
          </div>

          <h1
            aria-label={title}
            className="mt-5 text-[2.5rem] font-bold leading-[1.08] tracking-[-0.04em] text-[#17151c] sm:text-[3.25rem] lg:text-[3.6rem]"
          >
            Know what your project{" "}
            <span aria-hidden="true" className="text-[#6754e7]">
              should cost.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-[#67626f] sm:text-lg sm:leading-8">
            Describe your project and get a localized cost range, clear scope
            and professional quotation in minutes, not days.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-[#4d4857]">
            {["No credit card", "Instant estimate", "Localized pricing"].map(
              (label) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e8f6ef] text-[#187a55]">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {label}
                </span>
              ),
            )}
          </div>
        </div>

        <div id="estimator" className="min-w-0 scroll-mt-24">
          {estimator}
        </div>
      </div>
    </section>
  );
}
