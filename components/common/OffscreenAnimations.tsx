"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Pauses CSS animations inside `[data-pause-offscreen]` sections while they
 * are far outside the viewport. Sections are rendered with `anim-paused` so
 * below-the-fold animations never run during the initial hero scroll; this
 * observer lifts the pause as a section approaches the viewport.
 *
 * Re-runs on navigation because client-side route changes mount new sections
 * (for example the home page after visiting About) that still carry the
 * `anim-paused` class.
 */
export function OffscreenAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-pause-offscreen]"),
    );

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      targets.forEach((el) => el.classList.remove("anim-paused"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "anim-paused",
            !entry.isIntersecting,
          );
        });
      },
      { rootMargin: "250px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
