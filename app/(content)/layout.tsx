import type { ReactNode } from "react";
import { ContentHeader } from "@/components/layout/ContentHeader";
import { Footer } from "@/components/layout/Footer";

/**
 * Shared shell for every informational page. The home page keeps its own
 * interactive shell and is intentionally outside this route group.
 */
export default function ContentLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ContentHeader />
      <main id="main-content" className="min-h-screen overflow-x-clip bg-[#f7f7f9]">
        {children}
      </main>
      <Footer surface="page" />
    </>
  );
}
