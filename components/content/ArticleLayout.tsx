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
            <span aria-hidden="true" className="text-[#b8b3c0]">
              ·
            </span>
            <time dateTime={post.publishedAt}>
              Published {formatDate(post.publishedAt)}
            </time>
            <span aria-hidden="true" className="text-[#b8b3c0]">
              ·
            </span>
            <span>{post.readTime}</span>
          </>
        }
      />

      <div className="container-page py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start lg:gap-8">
          <article className="card p-5 sm:p-8">
            <div className="relative aspect-[16/8] overflow-hidden rounded-xl bg-[#efedf3]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 820px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="content-prose mt-7">{children}</div>

            <div className="mt-9 rounded-xl border border-[#e2dcf4] bg-[#f7f5ff] p-5">
              <p className="text-sm font-bold text-[#3a2f73]">
                Want a number for your own project?
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#5f5a68]">
                Describe what you are planning and CostCalc will build a
                localized range, scope and timeline in a few minutes.
              </p>
              <Link href="/#estimator" className="btn btn-primary mt-4">
                Start a free estimate
              </Link>
            </div>

            <p className="mt-6 text-xs leading-5 text-[#7b7682]">
              Last reviewed {formatDate(post.updatedAt)}. See our{" "}
              <Link
                href="/editorial-policy"
                className="font-semibold text-[#5743d6] underline underline-offset-2"
              >
                Editorial Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/disclaimer"
                className="font-semibold text-[#5743d6] underline underline-offset-2"
              >
                Disclaimer
              </Link>
              .
            </p>
          </article>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
            <nav aria-label="In this guide" className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b7682]">
                In this guide
              </p>
              <ol className="mt-2.5 space-y-1 text-sm">
                {toc.map((item, index) => (
                  <li key={item.id} className="flex gap-2">
                    <span className="mt-0.5 w-4 shrink-0 text-xs font-semibold text-[#a09aa8]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${item.id}`}
                      className="rounded text-[#544f5d] transition-colors hover:text-[#6754e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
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
