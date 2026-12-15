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

      <div className="container-page py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start lg:gap-8">
          <article className="card p-5 sm:p-8">
            {intro ? <div className="content-prose">{intro}</div> : null}

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 ${index === 0 && !intro ? "" : "mt-9"}`}
              >
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#1c1a22] sm:text-2xl">
                  {section.title}
                </h2>
                <div className="content-prose mt-2.5">{section.content}</div>
              </section>
            ))}
          </article>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
            <nav aria-label="On this page" className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b7682]">
                On this page
              </p>
              <ol className="mt-2.5 space-y-1 text-sm">
                {sections.map((section, index) => (
                  <li key={section.id} className="flex gap-2">
                    <span className="mt-0.5 w-4 shrink-0 text-xs font-semibold text-[#a09aa8]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${section.id}`}
                      className="rounded text-[#544f5d] transition-colors hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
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
