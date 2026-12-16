import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { PageHero } from "@/components/content/PageHero";
import { blogPosts } from "@/lib/blog";
import { SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Cost Estimation Blog — Practical Guides and Budget Advice",
  description:
    "Clear, practical guides to project costs: websites, mobile apps, ecommerce and AI projects. Learn what drives the price before you request a quote.",
  path: "/blog",
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]),
            {
              "@type": "Blog",
              name: "CostCalc Blog",
              url: `${SITE_URL}/blog`,
              description:
                "Practical guides to project costs, budgeting and the way the CostCalc estimator works.",
              blogPost: blogPosts.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                url: `${SITE_URL}/blog/${post.slug}`,
                datePublished: post.publishedAt,
                dateModified: post.updatedAt,
                author: { "@type": "Organization", name: "CostCalc" },
              })),
            },
          ],
        }}
      />

      <PageHero
        eyebrow="Blog"
        title="Practical guides for planning a project budget."
        description="No vague listicles and no invented prices. These guides explain the decisions that move a project's cost, so you can prepare a better brief and ask better questions."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-7 sm:py-16">
        {featured ? (
          <section aria-labelledby="featured-heading">
            <h2
              id="featured-heading"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#6b56d8]"
            >
              Latest guide
            </h2>
            <article className="mt-4 overflow-hidden rounded-[24px] border border-[#e7e4eb] bg-white shadow-[0_7px_25px_rgba(34,29,49,0.035)]">
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[220px] bg-[#efedf3] lg:min-h-[360px]">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 620px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-[#f0edff] px-2.5 py-1 text-[#6551d3]">
                      {featured.category}
                    </span>
                    <span className="text-[#9b93ad]">{featured.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.04em] text-[#201d27] sm:text-3xl">
                    <Link
                      href={`/blog/${featured.slug}`}
                      className="rounded transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                    >
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#6b6573] sm:text-base sm:leading-7">
                    {featured.description}
                  </p>
                  <p className="mt-4 text-xs font-medium text-[#8b8594]">
                    Published {formatDate(featured.publishedAt)}
                  </p>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl bg-[#211e29] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                  >
                    Read the guide
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </section>
        ) : null}

        <section aria-labelledby="all-posts-heading" className="mt-14">
          <h2
            id="all-posts-heading"
            className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl"
          >
            All guides
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e7e4eb] bg-white shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
              >
                <div className="relative aspect-[16/8] bg-[#efedf3]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-[#f0edff] px-2.5 py-1 text-[#6551d3]">
                      {post.category}
                    </span>
                    <span className="text-[#9b93ad]">{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-7 tracking-[-0.03em] text-[#302c37]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="rounded transition-colors hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#77727e]">
                    {post.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#8b8594]">
                    Published {formatDate(post.publishedAt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="blog-standards"
          className="mt-14 rounded-[24px] border border-[#e7e4eb] bg-white p-6 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-9"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h2
                id="blog-standards"
                className="text-2xl font-bold tracking-[-0.04em] text-[#201d27]"
              >
                How we write these guides
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#6b6573]">
                Every article is written for someone who has a real decision to
                make. We explain the cost drivers, avoid guaranteed outcomes and
                update guides when the underlying pricing assumptions change.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/editorial-policy"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#ddd8e4] bg-white px-4 py-2.5 text-sm font-bold text-[#4c4854] transition-colors hover:border-[#cec7ec] hover:text-[#5b48c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
              >
                Editorial Policy
              </Link>
              <Link
                href="/all-calculators"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#211e29] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
              >
                Browse calculators
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
