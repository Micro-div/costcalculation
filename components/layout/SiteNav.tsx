"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/common/Icon";
import { calculatorLinks, mainNav } from "@/lib/site";

const desktopLink =
  "whitespace-nowrap rounded-md px-1 py-2 text-sm font-medium text-[#4d4857] transition-colors hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6754e7]";
const mobileLink =
  "flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#3d3947] transition-colors hover:bg-[#f4f2f8] hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopCalculators() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="calculators-menu"
        className={`${desktopLink} inline-flex items-center gap-1`}
      >
        Calculators
        <Icon
          name="chevron-down"
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id="calculators-menu"
          className="absolute left-1/2 top-full z-50 mt-2 w-[320px] -translate-x-1/2 rounded-xl border border-[#e6e4eb] bg-white p-2 shadow-[0_12px_32px_rgba(24,21,32,0.12)]"
        >
          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7b7682]">
            Choose a calculator
          </p>
          <ul>
            {calculatorLinks.map((item) => (
              <li key={item.categoryId}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[#f5f3fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6754e7]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f1eeff] text-[#6754e7]">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold leading-5 text-[#322e3b]">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-[#efedf3] p-1">
            <Link
              href="/all-calculators"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-[#6754e7] transition-colors hover:bg-[#f5f3fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6754e7]"
            >
              All calculators
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

/** Desktop navigation shared by the home page and the content pages. */
export function DesktopNav() {
  const pathname = usePathname();

  return (
    <div className="hidden items-center gap-7 lg:flex">
      <Link
        href="/"
        aria-current={isActive(pathname, "/") ? "page" : undefined}
        className={`${desktopLink} ${isActive(pathname, "/") ? "text-[#6754e7]" : ""}`}
      >
        Home
      </Link>
      <DesktopCalculators />
      {mainNav
        .filter((item) => item.label !== "Home")
        .map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={`${desktopLink} ${isActive(pathname, item.href) ? "text-[#6754e7]" : ""}`}
          >
            {item.label}
          </Link>
        ))}
    </div>
  );
}

/** Mobile navigation links, including an accessible calculator accordion. */
export function MobileNavLinks({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  const [calculatorsOpen, setCalculatorsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-1">
      <Link
        href="/"
        onClick={onNavigate}
        aria-current={pathname === "/" ? "page" : undefined}
        className={mobileLink}
      >
        Home
      </Link>

      <button
        type="button"
        onClick={() => setCalculatorsOpen((value) => !value)}
        aria-expanded={calculatorsOpen}
        aria-controls="mobile-calculators-menu"
        className={`${mobileLink} justify-between text-left`}
      >
        Calculators
        <Icon
          name="chevron-down"
          className={`h-4 w-4 transition-transform ${calculatorsOpen ? "rotate-180" : ""}`}
        />
      </button>

      {calculatorsOpen && (
        <div
          id="mobile-calculators-menu"
          className="ml-3 border-l border-[#e6e4eb] pl-3"
        >
          <ul className="flex flex-col gap-0.5 py-1">
            {calculatorLinks.map((item) => (
              <li key={item.categoryId}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#5c5764] transition-colors hover:bg-[#f5f3fa] hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/all-calculators"
                onClick={onNavigate}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-[#6754e7] transition-colors hover:bg-[#f5f3fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
              >
                All calculators
              </Link>
            </li>
          </ul>
        </div>
      )}

      {mainNav
        .filter((item) => item.label !== "Home")
        .map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={mobileLink}
          >
            {item.label}
          </Link>
        ))}
    </div>
  );
}
