"use client";

import { Icon } from "@/components/common/Icon";
import type { Category } from "@/types";

/**
 * A service card that asks the estimator to prefill this category. Uses a DOM
 * event so the surrounding section can stay a server component.
 */
export function ServiceCard({
  category,
  range,
}: {
  category: Category;
  range: string;
}) {
  const choose = () => {
    window.dispatchEvent(
      new CustomEvent("costcalc:choose-category", {
        detail: category.id,
      }),
    );
  };

  return (
    <button
      type="button"
      onClick={choose}
      className="card group flex h-full w-full flex-col rounded-2xl p-5 text-left transition-colors hover:border-[#c9c1ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
    >
      <div className="flex items-start justify-between">
        <span className="icon-tile">
          <Icon name={category.icon} />
        </span>
        <Icon
          name="arrow-right"
          className="mt-1 h-4 w-4 text-[#b3aeba] transition-colors group-hover:text-[#6754e7]"
        />
      </div>
      <h3 className="mt-4 text-base font-bold tracking-[-0.02em] text-[#1c1a22]">
        {category.shortName}
      </h3>
      <p className="mt-1.5 flex-1 text-xs leading-5 text-[#67626f]">
        {category.description}
      </p>
      <p className="mt-4 text-xs font-semibold text-[#6754e7]">
        Typical range {range}
      </p>
    </button>
  );
}
