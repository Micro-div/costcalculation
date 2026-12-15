import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { PageHero } from "@/components/content/PageHero";
import { categories } from "@/constants";
import { blogPosts } from "@/lib/blog";
import { calculatorLinks, pageMetadata, SITE_URL } from "@/lib/site";
import type { Category } from "@/types";

export const metadata: Metadata = pageMetadata({
  title: "All Project Cost Calculators — Websites, Apps, Design and More",
  description:
    "Browse every CostCalc estimator: websites, mobile apps, ecommerce, UI/UX, SEO, social media, branding and AI projects. Pick a calculator and get a localized range.",
  path: "/all-calculators",
});

const calculators = calculatorLinks.flatMap((link) => {
  const category = categories.find((item) => item.id === link.categoryId);
  return category ? [{ link, category: category as Category }] : [];
});

const included = [
  {
    icon: "target" as const,
    title: "A realistic range",
    text: "A low and high figure based on the scope you describe, not a single number with no context.",
  },
  {
    icon: "layers" as const,
    title: "A scope outline",
    text: "The main deliverables and assumptions behind the estimate, so you can see what is included.",
  },
  {
    icon: "clock" as const,
    title: "A timeline",
    text: "An estimated duration based on project size and quality, useful for planning the work.",
  },
  {
    icon: "file-text" as const,
    title: "A quotation draft",
    text: "An editable line-item quotation you can adjust, save on your device or print to PDF.",
  },
];

const faqs = [
  {
    question: "Are the calculators free to use?",
    answer:
      "Yes. You can create an estimate without an account, a credit card or a subscription. There is no paywall on the result.",
  },
  {
    question: "Do I need a complete project brief?",
    answer:
      "No. A sentence or two is enough to start. The more detail you give about features, size and location, the more useful the estimate becomes. The tool will ask follow-up questions when something important is missing.",
  },
  {
    question: "Which currency will I see?",
    answer:
      "The estimate uses the currency of the city you select, with the matching local tax assumption and market multiplier. You can change the location before generating the result.",
  },
  {
    question: "Can I save or share the result?",
    answer:
      "Yes. You can save an estimate in your browser's local storage, share a link that expires after 30 days, or open the quotation editor and print it to PDF.",
  },
  {
    question: "Why is the estimate a range instead of one price?",
    answer:
      "A range reflects the uncertainty that exists before a detailed proposal. Scope, quality, team rates and local conditions can move the final price. The range is a planning tool, not a binding quote.",
  },
];

export default function AllCalculatorsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "All Calculators", path: "/all-calculators" },
            ]),
            {
              "@type": "ItemList",
              name: "CostCalc project cost calculators",
              itemListElement: calculators.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.link.label,
                url: `${SITE_URL}/all-calculators#${item.link.slug}`,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ],
        }}
      />

      <PageHero
        eyebrow="All Calculators"
        title="Pick the calculator that matches what you are planning."
        description="Every estimator uses the same localized pricing engine but starts with a different project type. Choose a category, describe the work and get a clear range with scope and timeline."
        breadcrumbs={[{ label: "All Calculators" }]}
      />

      <div className="container-page py-10 sm:py-12">
        <section aria-labelledby="calculator-list-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="calculator-list-heading" className="section-title">
                Project calculators
              </h2>
              <p className="section-lead mt-2 max-w-2xl">
                All eight categories open the same free estimator with the
                matching starting point selected.
              </p>
            </div>
            <Link href="/#estimator" className="btn btn-primary shrink-0">
              Start from scratch
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {calculators.map(({ link, category }) => (
              <article
                key={link.categoryId}
                id={link.slug}
                className="card flex flex-col scroll-mt-24 p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="icon-tile h-11 w-11">
                    <Icon name={category.icon} className="h-5 w-5" />
                  </span>
                  <span className="badge bg-[#f1eeff] text-[#5743b8]">
                    Free
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#1c1a22]">
                  {link.label}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#67626f]">
                  {category.description} You can start with a short description
                  and refine the size, quality and location as you go.
                </p>
                <p className="mt-4 rounded-lg bg-[#f8f7fa] px-3.5 py-3 text-xs leading-5 text-[#5f5a68]">
                  <span className="font-semibold text-[#3d3947]">
                    Example brief:
                  </span>{" "}
                  {category.example}
                </p>
                <Link
                  href={link.href}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg text-sm font-semibold text-[#5743d6] underline-offset-4 transition-colors hover:text-[#4636a6] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
                >
                  Open the {link.shortLabel.toLowerCase()} calculator
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="included-heading" className="mt-12 sm:mt-16">
          <h2 id="included-heading" className="section-title">
            What each estimate includes
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((item) => (
              <div key={item.title} className="card p-5">
                <span className="icon-tile">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#1c1a22]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#67626f]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="numbers-heading"
          className="card mt-12 p-5 sm:mt-16 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 id="numbers-heading" className="section-title">
                Where the numbers come from
              </h2>
              <p className="section-lead mt-3">
                The model reads your description and extracts requirements. It
                does not choose a price. Amounts are calculated from rate cards
                in the app, then adjusted for size, quality and location.
              </p>
              <Link
                href="/blog/how-costcalc-uses-ai"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#5743d6] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
              >
                Read how the AI works
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
            <ol className="space-y-4">
              {[
                {
                  title: "Requirements, not guesses",
                  text: "The AI returns project type, features and quantities. If the brief is too vague, it asks for the missing detail instead of inventing it.",
                },
                {
                  title: "Rule-based pricing",
                  text: "Base cards, feature add-ons, size and quality multipliers, contingency and tax are applied in a fixed order.",
                },
                {
                  title: "Local adjustments",
                  text: "A country multiplier, city multiplier and local tax assumption convert the USD base into the currency you selected.",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#17151c] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1c1a22]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#67626f]">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="calculators-faq" className="mt-12 sm:mt-16">
          <h2 id="calculators-faq" className="section-title">
            Questions about the calculators
          </h2>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="card group p-5"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-bold text-[#1c1a22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]">
                  {faq.question}
                  <Icon
                    name="chevron-down"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9b95a8] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-[#67626f]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="reading-heading" className="mt-12 sm:mt-16">
          <h2 id="reading-heading" className="section-title">
            Before you start
          </h2>
          <p className="section-lead mt-2 max-w-2xl">
            These guides explain the biggest cost drivers and how to prepare a
            brief that produces a more useful estimate.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card group flex flex-col p-5 transition-colors hover:border-[#c9c1ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6754e7]">
                  {post.category}
                </p>
                <h3 className="mt-2 text-base font-bold leading-6 text-[#1c1a22]">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#67626f]">
                  {post.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5743d6]">
                  Read the guide
                  <Icon
                    name="arrow-right"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
