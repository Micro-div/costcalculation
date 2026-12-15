"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/common/Icon";
import { LogoMagnet } from "./LogoMagnet";
import { MenuToggle } from "./MenuToggle";
import { DesktopNav, MobileNavLinks } from "./SiteNav";

/** Sticky header for the informational and policy pages. */
export function ContentHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e7ed]/90 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
      <nav
        className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-7"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          aria-label="CostCalc home"
          onClick={closeMenu}
          className="brand-link inline-flex items-center leading-none"
        >
          <LogoMagnet />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href="/#estimator"
            className="hidden min-h-[40px] items-center gap-2 rounded-lg border border-[#d1d5db] bg-[#f3f4f6] px-3 py-2 text-sm font-semibold text-[#4c4854] transition-all duration-200 hover:border-[#c9c5d0] hover:bg-[#e5e7eb] hover:text-[#374151] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8] lg:flex"
          >
            <Icon name="calculator" className="h-4 w-4" />
            <span className="whitespace-nowrap">Start free estimate</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#e5e2e9] text-[#393541] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8] sm:h-11 sm:w-11 lg:hidden"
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
          className="border-t border-[#ece9ef] bg-white px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
            <MobileNavLinks onNavigate={closeMenu} />
            <Link
              href="/#estimator"
              onClick={closeMenu}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#211e29] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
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
