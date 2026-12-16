import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { RelatedLinks, type RelatedLink } from "./RelatedLinks";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  intro?: ReactNode;
  sections: LegalSection[];
  related?: RelatedLink[];
}

/**
 * Long-form legal layout with a table of contents and a readable measure.
 * Sections are real <section> elements so in-page links and screen readers
 * both work properly.
 */
export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  breadcrumbs,
  intro,
  sections,
  related = [],
}: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        meta={<span>Last updated: {updated}</span>}
      />

      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-7 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0 rounded-[24px] border border-[#e7e4eb] bg-white p-6 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-10">
            {intro ? <div className="content-prose">{intro}</div> : null}

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 ${index === 0 && !intro ? "" : "mt-10"}`}
              >
                <h2 className="text-xl font-bold tracking-[-0.03em] text-[#2b2732] sm:text-2xl">
                  {section.title}
                </h2>
                <div className="content-prose mt-3">{section.content}</div>
              </section>
            ))}
          </article>

          <aside className="order-first flex flex-col gap-5 lg:order-none lg:sticky lg:top-24">
            <nav
              aria-label="On this page"
              className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                On this page
              </p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {sections.map((section, index) => (
                  <li key={section.id} className="flex gap-2">
                    <span className="mt-0.5 w-4 shrink-0 text-xs font-bold text-[#b0aab8]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${section.id}`}
                      className="rounded text-[#5b5563] transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {related.length > 0 ? <RelatedLinks links={related} /> : null}
          </aside>
        </div>
      </div>
    </>
  );
}
