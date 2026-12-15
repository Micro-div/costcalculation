import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { PageHero } from "@/components/content/PageHero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About CostCalc — Clear Project Costs Before You Commit",
  description:
    "Why CostCalc exists, how the AI-assisted estimator works, and where the numbers come from. An independent tool built for clearer project planning.",
  path: "/about",
});

const steps = [
  {
    icon: "sparkles" as const,
    title: "You describe the work",
    text: "Write what you are planning in everyday language. A short brief is enough; you do not need a technical specification.",
  },
  {
    icon: "layers" as const,
    title: "The model reads the brief",
    text: "AI extracts the project type, features, quantities and location hint. It is asked for structured requirements, never for a price.",
  },
  {
    icon: "calculator" as const,
    title: "The pricing engine calculates",
    text: "Rate tables, size, quality and local multipliers turn those requirements into a range, a breakdown and a timeline.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About CostCalc"
        title="A clearer starting point for the next thing you build."
        description="CostCalc is an independent estimating tool for websites, apps, design work, marketing and physical projects. It turns a plain description into a structured range, scope and timeline, so you can plan before you commit."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <div className="container-page py-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-8">
          <div className="space-y-6">
            <section aria-labelledby="why-costcalc" className="card p-5 sm:p-7">
              <h2
                id="why-costcalc"
                className="text-2xl font-bold tracking-[-0.03em] text-[#1c1a22]"
              >
                Most budgets start with a guess.
              </h2>
              <div className="content-prose mt-3">
                <p>
                  A project idea can feel concrete long before anyone knows what
                  it costs. The usual next step is a chain of emails, a vague
                  &ldquo;it depends&rdquo; and a proposal that arrives days later. That
                  delay makes it hard to compare options, set a realistic budget
                  or decide whether an idea is worth pursuing at all.
                </p>
                <p>
                  CostCalc was built to shorten that first step. You describe
                  the work, answer a few questions about size, quality and
                  location, and get a structured estimate you can actually
                  discuss. It is not a replacement for a detailed proposal from
                  a contractor. It is a way to walk into that conversation with
                  a number instead of a blank page.
                </p>
              </div>
            </section>

            <section aria-labelledby="how-it-works" className="card p-5 sm:p-7">
              <h2
                id="how-it-works"
                className="text-2xl font-bold tracking-[-0.03em] text-[#1c1a22]"
              >
                How the estimator works
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#67626f] sm:text-base">
                The process is intentionally simple on the surface. Underneath,
                the AI and the pricing engine have separate jobs.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-[#e6e4eb] bg-[#fbfafc] p-4"
                  >
                    <span className="icon-tile h-9 w-9">
                      <Icon name={step.icon} className="h-4 w-4" />
                    </span>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#7b7682]">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-[#1c1a22]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#67626f]">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="different" className="card p-5 sm:p-7">
              <h2
                id="different"
                className="text-2xl font-bold tracking-[-0.03em] text-[#1c1a22]"
              >
                What we do differently
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    icon: "shield" as const,
                    title: "The AI never sets the price",
                    text: "It only extracts requirements. Every amount comes from rule-based rate tables, so the model cannot invent a number.",
                  },
                  {
                    icon: "globe" as const,
                    title: "Localized from the start",
                    text: "Choose a country and city to apply the matching currency, tax assumption and market multiplier.",
                  },
                  {
                    icon: "file-text" as const,
                    title: "A breakdown, not a black box",
                    text: "See the scope, line items, timeline and assumptions behind the range, then edit the quotation.",
                  },
                  {
                    icon: "lock" as const,
                    title: "No account required",
                    text: "Start an estimate without signing up. Saved history stays in your browser unless you choose to share a link.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span className="icon-tile h-9 w-9">
                      <Icon name={item.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#1c1a22]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#67626f]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="who-for" className="card p-5 sm:p-7">
              <h2
                id="who-for"
                className="text-2xl font-bold tracking-[-0.03em] text-[#1c1a22]"
              >
                Who it is for
              </h2>
              <div className="content-prose mt-3">
                <p>
                  CostCalc is used by people who need a practical number before
                  a formal quote: a small business owner planning a new site, a
                  freelancer checking whether a brief is in scope, an agency
                  preparing a first conversation, or a client comparing two
                  very different proposals.
                </p>
                <p>
                  It covers eight common categories, from website development
                  and mobile apps to branding, SEO and AI projects. The same
                  estimator also handles physical work such as construction,
                  fit-out, farms and venues, because the underlying pricing
                  engine supports per-unit rates as well as software projects.
                </p>
              </div>
            </section>

            <section
              aria-labelledby="not"
              className="rounded-2xl border border-[#f0dfbd] bg-[#fffaf0] p-5 sm:p-7"
            >
              <h2
                id="not"
                className="text-xl font-bold tracking-[-0.02em] text-[#5d431d]"
              >
                What CostCalc is not
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#6d5a3e]">
                {[
                  "It is not a binding quotation or a contract.",
                  "It is not a marketplace, and we do not sell contractor services.",
                  "It is not financial, legal, architectural or engineering advice.",
                  "It is not a substitute for an on-site inspection when physical work is involved.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b98a45]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-[#6d5a3e]">
                You can read the full limits of the service in our{" "}
                <Link
                  href="/disclaimer"
                  className="font-semibold text-[#8a5a1f] underline underline-offset-2"
                >
                  Disclaimer
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms-and-conditions"
                  className="font-semibold text-[#8a5a1f] underline underline-offset-2"
                >
                  Terms and Conditions
                </Link>
                .
              </p>
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
            <div className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b7682]">
                Try it
              </p>
              <p className="mt-2 text-sm leading-6 text-[#67626f]">
                A first estimate takes a few minutes and does not require an
                account.
              </p>
              <Link href="/#estimator" className="btn btn-primary mt-4 w-full">
                Start free estimate
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>

            <div className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b7682]">
                Go deeper
              </p>
              <ul className="mt-2.5 space-y-2 text-sm">
                {[
                  { label: "All calculators", href: "/all-calculators" },
                  { label: "How our AI works", href: "/blog/how-costcalc-uses-ai" },
                  { label: "Editorial Policy", href: "/editorial-policy" },
                  { label: "Contact Us", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded font-semibold text-[#5743d6] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
