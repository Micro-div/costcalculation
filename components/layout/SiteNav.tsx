"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/common/Icon";
import { calculatorLinks, mainNav } from "@/lib/site";

const desktopLink =
  "whitespace-nowrap rounded-md text-sm font-medium text-[#4c4854] transition-colors hover:text-[#ea580c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b56d8]";
const mobileLink =
  "flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-sm font-semibold text-[#4c4854] transition-colors hover:bg-[#f5f3f8] hover:text-[#ea580c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]";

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
          className="absolute left-1/2 top-full z-50 mt-3 w-[340px] -translate-x-1/2 rounded-2xl border border-[#e7e4eb] bg-white p-2 shadow-[0_18px_50px_rgba(33,29,44,0.16)]"
        >
          <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
            Choose a calculator
          </p>
          <ul>
            {calculatorLinks.map((item) => (
              <li key={item.categoryId}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f6f4fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6b56d8]"
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#efecff] text-[#6651d3]">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold leading-5 text-[#37323f]">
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
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#6651d3] transition-colors hover:bg-[#f6f4fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6b56d8]"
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
      {mainNav.map((item) =>
        item.label === "Home" ? (
          <span key={item.href} className="flex items-center gap-7">
            <Link
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`${desktopLink} ${isActive(pathname, item.href) ? "text-[#6651d3]" : ""}`}
            >
              {item.label}
            </Link>
            <DesktopCalculators />
          </span>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className={`${desktopLink} ${isActive(pathname, item.href) ? "text-[#6651d3]" : ""}`}
          >
            {item.label}
          </Link>
        ),
      )}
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
          className="ml-3 border-l border-[#e7e4eb] pl-3"
        >
          <ul className="flex flex-col gap-0.5 py-1">
            {calculatorLinks.map((item) => (
              <li key={item.categoryId}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#5c5764] transition-colors hover:bg-[#f5f3f8] hover:text-[#ea580c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/all-calculators"
                onClick={onNavigate}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-bold text-[#6651d3] transition-colors hover:bg-[#f5f3f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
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
