import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { BlogPost } from "@/lib/blog";
import { PageHero } from "./PageHero";
import { RelatedLinks, type RelatedLink } from "./RelatedLinks";

function formatDate(value: string) {
  const date = new Date(`${value}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function ArticleLayout({
  post,
  toc,
  related,
  children,
}: {
  post: BlogPost;
  toc: Array<{ id: string; title: string }>;
  related: RelatedLink[];
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.description}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        meta={
          <>
            <span>By the CostCalc team</span>
            <span aria-hidden="true" className="text-[#c2bdc9]">
              ·
            </span>
            <time dateTime={post.publishedAt}>
              Published {formatDate(post.publishedAt)}
            </time>
            {post.updatedAt !== post.publishedAt ? (
              <>
                <span aria-hidden="true" className="text-[#c2bdc9]">
                  ·
                </span>
                <time dateTime={post.updatedAt}>
                  Updated {formatDate(post.updatedAt)}
                </time>
              </>
            ) : null}
            <span aria-hidden="true" className="text-[#c2bdc9]">
              ·
            </span>
            <span>{post.readTime}</span>
          </>
        }
      />

      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-7 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0 rounded-[24px] border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-9">
            <div className="relative aspect-[12/7] overflow-hidden rounded-2xl bg-[#efedf3]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 820px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="content-prose mt-8">{children}</div>

            <div className="mt-10 rounded-2xl border border-[#e2dcf4] bg-[#f7f5ff] p-5 sm:p-6">
              <p className="text-sm font-bold text-[#3a2f73]">
                Want a number for your own project?
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#625d6a]">
                Describe what you are planning and CostCalc will build a
                localized range, scope and timeline in a few minutes.
              </p>
              <Link
                href="/#estimator"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#211e29] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
              >
                Start a free estimate
              </Link>
            </div>

            <p className="mt-6 text-xs leading-5 text-[#7b7682]">
              Last reviewed {formatDate(post.updatedAt)}. See our{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-[#5b48c9] underline underline-offset-2"
              >
                Editorial Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/disclaimer"
                className="font-semibold text-[#5b48c9] underline underline-offset-2"
              >
                Disclaimer
              </Link>
              .
            </p>
          </article>

          <aside className="order-first flex flex-col gap-5 lg:order-none lg:sticky lg:top-24">
            <nav
              aria-label="In this guide"
              className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                In this guide
              </p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {toc.map((item, index) => (
                  <li key={item.id} className="flex gap-2">
                    <span className="mt-0.5 w-4 shrink-0 text-xs font-bold text-[#b0aab8]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${item.id}`}
                      className="rounded text-[#5b5563] transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <RelatedLinks title="Keep reading" links={related} />
          </aside>
        </div>
      </div>
    </>
  );
}
