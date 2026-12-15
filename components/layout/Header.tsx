"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/common/Icon";
import { useModalA11y } from "@/lib/useModalA11y";
import { Brand } from "./Brand";
import { MenuToggle } from "./MenuToggle";
import { DesktopNav, MobileNavLinks } from "./SiteNav";
import type { HistoryEntry } from "@/types";

interface HeaderProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onEstimateClick: () => void;
  history: HistoryEntry[];
  onLoadHistory: (entry: HistoryEntry) => void;
  onDeleteHistory: (id: string) => void;
  onClearHistory: () => void;
}

const historyBadge =
  "rounded-full bg-[#efedf4] px-1.5 py-0.5 text-xs font-bold text-[#5c5764]";

export function Header({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onEstimateClick,
  history,
  onLoadHistory,
  onDeleteHistory,
  onClearHistory,
}: HeaderProps) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyClosing, setHistoryClosing] = useState(false);
  const historyDialogRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const closeHistory = useCallback(() => {
    setHistoryClosing(true);
    window.setTimeout(() => {
      setHistoryOpen(false);
      setHistoryClosing(false);
    }, 160);
  }, []);

  useModalA11y(historyDialogRef, closeHistory, undefined, historyOpen);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-[#e6e4eb]">
        <nav
          className="container-page flex h-16 items-center justify-between gap-4"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            aria-label="CostCalc home"
            onClick={(e) => {
              onCloseMobileMenu();
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="inline-flex shrink-0 items-center leading-none"
          >
            <Brand />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                historyOpen ? closeHistory() : setHistoryOpen(true)
              }
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-[#4d4857] transition-colors hover:bg-[#f3f1f7] hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7] lg:inline-flex"
              aria-expanded={historyOpen}
              aria-label="Saved estimates and drafts"
            >
              <Icon name="clock" className="h-4 w-4" />
              History
              {history.length > 0 && (
                <span className={historyBadge}>{history.length}</span>
              )}
            </button>
            <button
              type="button"
              onClick={onEstimateClick}
              className="btn btn-primary hidden min-h-[38px] px-3.5 py-2 lg:inline-flex"
              aria-label="New estimate"
            >
              <Icon name="plus" className="h-4 w-4" />
              <span className="whitespace-nowrap">New estimate</span>
            </button>
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0dde7] text-[#322e3b] transition-colors hover:bg-[#f7f6f9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7] lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation"
            >
              <MenuToggle open={mobileMenuOpen} />
            </button>
          </div>
        </nav>
        {mobileMenuOpen && (
          <div className="border-t border-[#eceaeff0] bg-white lg:hidden">
            <div className="container-page flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
              <MobileNavLinks onNavigate={onCloseMobileMenu} />
              <button
                type="button"
                onClick={() => {
                  onCloseMobileMenu();
                  setHistoryOpen(true);
                }}
                className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#3d3947] transition-colors hover:bg-[#f4f2f8] hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
              >
                <Icon name="clock" className="h-4 w-4" />
                History
                {history.length > 0 && (
                  <span className={historyBadge}>{history.length}</span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMobileMenu();
                  onEstimateClick();
                }}
                className="btn btn-primary mt-2 w-full"
              >
                <Icon name="plus" className="h-4 w-4" />
                New estimate
              </button>
            </div>
          </div>
        )}
      </header>

      {historyOpen && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#17151c]/40 p-4 ${historyClosing ? "history-backdrop--closing" : "history-backdrop"}`}
          onPointerDown={closeHistory}
        >
          <div
            ref={historyDialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="History"
            onPointerDown={(e) => e.stopPropagation()}
            className={`flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#e6e4eb] bg-white shadow-[0_24px_60px_rgba(20,17,28,0.24)] outline-none ${historyClosing ? "history-modal--closing" : "history-modal"}`}
          >
            <div className="flex items-center justify-between border-b border-[#efedf3] px-5 py-4">
              <p className="text-base font-bold text-[#1c1a22]">History</p>
              <div className="flex items-center gap-3">
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="text-xs font-semibold text-[#7b7682] transition hover:text-[#6754e7]"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeHistory}
                  className="grid h-8 w-8 place-items-center rounded-lg text-[#7b7682] transition hover:bg-[#f4f2f8] hover:text-[#322e3b]"
                  aria-label="Close history"
                >
                  <Icon name="close" className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {history.length === 0 ? (
                <p className="px-6 py-12 text-center text-sm text-[#7b7682]">
                  No saved estimates or drafts yet.
                </p>
              ) : (
                <ul className="divide-y divide-[#f2f0f5]">
                  {history.map((entry) => (
                    <li key={entry.id} className="group relative">
                      <button
                        type="button"
                        onClick={() => {
                          onLoadHistory(entry);
                          onCloseMobileMenu();
                          closeHistory();
                        }}
                        className="w-full px-5 py-4 pr-12 text-left transition hover:bg-[#f8f7fa]"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                              entry.type === "estimate"
                                ? "bg-[#e8f6ef] text-[#187a55]"
                                : "bg-[#fef3e2] text-[#9a6510]"
                            }`}
                          >
                            {entry.type}
                          </span>
                          <p className="truncate text-sm font-semibold text-[#322e3b]">
                            {entry.title}
                          </p>
                        </div>
                        <p className="mt-1 text-xs text-[#8b8594]">
                          {formatDate(entry.savedAt)}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteHistory(entry.id);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#b3aeba] opacity-0 transition hover:bg-[#f4f2f8] hover:text-[#6754e7] focus-visible:opacity-100 group-hover:opacity-100"
                        aria-label="Delete entry"
                      >
                        <Icon name="close" className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
