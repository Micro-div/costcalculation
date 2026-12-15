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

      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-7 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="space-y-10">
            <section aria-labelledby="why-costcalc" className="rounded-[24px] border border-[#e7e4eb] bg-white p-6 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-9">
              <h2 id="why-costcalc" className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl">
                Most budgets start with a guess.
              </h2>
              <div className="content-prose mt-4">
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

            <section aria-labelledby="how-it-works">
              <h2 id="how-it-works" className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl">
                How the estimator works
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-[#6b6573]">
                The process is intentionally simple on the surface. Underneath,
                the AI and the pricing engine have separate jobs.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="h-full rounded-[20px] border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#efecff] text-[#6651d3]">
                      <Icon name={step.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9b93ad]">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-[#302c37]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#77727e]">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="different" className="rounded-[24px] border border-[#e7e4eb] bg-white p-6 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-9">
              <h2 id="different" className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl">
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
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f0edff] text-[#6551d3]">
                      <Icon name={item.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#302c37]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#77727e]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="who-for">
              <h2 id="who-for" className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl">
                Who it is for
              </h2>
              <div className="content-prose mt-4">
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

            <section aria-labelledby="not" className="rounded-[24px] border border-[#f0d9b8] bg-[#fffaf2] p-6 sm:p-8">
              <h2 id="not" className="text-xl font-bold tracking-[-0.03em] text-[#5d431d]">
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
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b98a45]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-[#6d5a3e]">
                You can read the full limits of the service in our{" "}
                <Link href="/disclaimer" className="font-semibold text-[#8a5a1f] underline underline-offset-2">
                  Disclaimer
                </Link>{" "}
                and{" "}
                <Link href="/terms-and-conditions" className="font-semibold text-[#8a5a1f] underline underline-offset-2">
                  Terms and Conditions
                </Link>
                .
              </p>
            </section>
          </div>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                Try it
              </p>
              <p className="mt-2 text-sm leading-6 text-[#625d6a]">
                A first estimate takes a few minutes and does not require an
                account.
              </p>
              <Link
                href="/#estimator"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#211e29] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
              >
                Start free estimate
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                Go deeper
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  { label: "All calculators", href: "/all-calculators" },
                  { label: "How our AI works", href: "/blog/how-costcalc-uses-ai" },
                  { label: "Editorial Policy", href: "/editorial-policy" },
                  { label: "Contact Us", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded font-semibold text-[#5b48c9] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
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
