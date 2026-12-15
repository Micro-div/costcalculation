"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/common/Icon";
import { Brand } from "./Brand";
import { MenuToggle } from "./MenuToggle";
import { DesktopNav, MobileNavLinks } from "./SiteNav";

/** Sticky header for the informational and policy pages. */
export function ContentHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#e6e4eb]">
      <nav
        className="container-page flex h-16 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          aria-label="CostCalc home"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center leading-none"
        >
          <Brand />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href="/#estimator"
            className="btn btn-primary hidden min-h-[38px] px-3.5 py-2 lg:inline-flex"
          >
            <Icon name="calculator" className="h-4 w-4" />
            <span className="whitespace-nowrap">Start free estimate</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0dde7] text-[#322e3b] transition-colors hover:bg-[#f7f6f9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="content-mobile-menu"
            aria-label="Toggle navigation"
          >
            <MenuToggle open={menuOpen} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="content-mobile-menu"
          className="border-t border-[#eceaeff0] bg-white lg:hidden"
        >
          <div className="container-page flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
            <MobileNavLinks onNavigate={closeMenu} />
            <Link
              href="/#estimator"
              onClick={closeMenu}
              className="btn btn-primary mt-2 w-full"
            >
              <Icon name="calculator" className="h-4 w-4" />
              Start free estimate
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
