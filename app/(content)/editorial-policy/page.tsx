import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/content/LegalPage";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy — How We Research and Review Content",
  description:
    "How CostCalc creates and reviews its guides and pricing content, how AI is used, how corrections are handled, and why advertising does not influence editorial decisions.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Editorial Policy", path: "/editorial-policy" },
        ])}
      />
      <LegalPage
        eyebrow="Editorial"
        title="Editorial Policy"
        description="CostCalc publishes practical cost guides and maintains the pricing assumptions behind the estimator. This page explains how that content is researched, reviewed and corrected."
        updated="15 December 2026"
        breadcrumbs={[{ label: "Editorial Policy" }]}
        related={[
          { label: "About Us", href: "/about" },
          { label: "Blog", href: "/blog" },
          { label: "Disclaimer", href: "/disclaimer" },
          { label: "Contact Us", href: "/contact" },
        ]}
        intro={
          <>
            <p>
              Our goal is simple: help people understand what a project is likely
              to cost and why, without pretending that a preliminary estimate is a
              guaranteed price. This policy applies to the blog, the calculator
              descriptions and the explanatory pages on the site.
            </p>
          </>
        }
        sections={[
          {
            id: "who-writes",
            title: "1. Who creates the content",
            content: (
              <>
                <p>
                  CostCalc&rsquo;s guides and policy pages are written and
                  reviewed by the people who build and maintain the product. We do
                  not publish under invented author names or claim credentials we
                  do not hold.
                </p>
                <p>
                  The product is independent. We do not present ourselves as a
                  development agency, a law firm, a financial adviser or a
                  licensed construction professional.
                </p>
              </>
            ),
          },
          {
            id: "research",
            title: "2. How we research",
            content: (
              <>
                <p>Content is based on sources we can inspect and explain:</p>
                <ul>
                  <li>
                    The rate cards, category baselines, multipliers and tax
                    assumptions used by the estimator.
                  </li>
                  <li>
                    Public information about how projects are scoped, priced and
                    delivered in each category.
                  </li>
                  <li>
                    Feedback from people who use the estimator and tell us where a
                    result or explanation did not make sense.
                  </li>
                  <li>
                    The provider documentation behind the AI, hosting and storage
                    services described in the policies.
                  </li>
                </ul>
                <p>
                  We do not invent statistics, testimonials, customer counts or
                  case studies. If we cannot support a claim, we remove it or
                  phrase it as a general observation rather than a fact.
                </p>
              </>
            ),
          },
          {
            id: "ai",
            title: "3. How we use AI",
            content: (
              <>
                <p>
                  AI is part of the product: it extracts project requirements from
                  a description and generates chat replies. It does not set prices
                  and it does not write our published guides autonomously.
                </p>
                <p>
                  If a future article is drafted with AI assistance, it will be
                  reviewed and edited by a person before publication, and the page
                  will say so. We do not use AI to fabricate quotes, sources or
                  first-hand experience.
                </p>
              </>
            ),
          },
          {
            id: "pricing",
            title: "4. Pricing content and review dates",
            content: (
              <>
                <p>
                  The estimator uses a single pricing configuration with a review
                  date. That date appears on the estimate and quotation, so you can
                  see how current the inputs are. When exchange rates, tax rates or
                  rate cards change, the date is updated with them.
                </p>
                <p>
                  Cost guides describe cost drivers and general market patterns.
                  They do not promise that a specific project will match a
                  particular range. For a localized number, use the{" "}
                  <Link href="/all-calculators">calculators</Link>.
                </p>
              </>
            ),
          },
          {
            id: "review",
            title: "5. Review and updates",
            content: (
              <>
                <p>
                  Guides are reviewed when the underlying assumptions change, when
                  a reader reports a problem, or when a section becomes misleading.
                  Each article shows a published date and a last-reviewed date.
                </p>
                <p>
                  A review does not always mean a rewrite. Sometimes the right
                  change is a clarification, a removed claim or a new internal
                  link to a more useful page.
                </p>
              </>
            ),
          },
          {
            id: "corrections",
            title: "6. Corrections",
            content: (
              <>
                <p>
                  If you find an error, email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Content%20correction`}>
                    {CONTACT_EMAIL}
                  </a>{" "}
                  with the page address and the specific sentence or figure you
                  believe is wrong. Please include a source if you have one.
                </p>
                <p>
                  We aim to review substantive corrections promptly. When a
                  correction changes the meaning of a page, we update the
                  last-reviewed date. We do not silently rewrite a page to hide a
                  mistake.
                </p>
              </>
            ),
          },
          {
            id: "independence",
            title: "7. Independence and advertising",
            content: (
              <>
                <p>
                  CostCalc does not currently display third-party advertising or
                  use affiliate links. If advertising is added, advertisers will
                  not be able to review, approve or change editorial content,
                  estimates or policy pages.
                </p>
                <p>
                  Any sponsored content or affiliate relationship will be labelled
                  clearly. Payment will never buy a better estimate or a more
                  favourable mention.
                </p>
              </>
            ),
          },
          {
            id: "external-sources",
            title: "8. External sources and links",
            content: (
              <>
                <p>
                  We link to external sources when they help explain a policy, a
                  provider or a technical concept. We check links when we add them
                  and update or remove them when they stop working. An external
                  link is not an endorsement of everything on that site.
                </p>
              </>
            ),
          },
          {
            id: "contact",
            title: "9. Contact the editors",
            content: (
              <>
                <p>
                  Questions, corrections and suggestions can be sent to{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Editorial%20question`}>
                    {CONTACT_EMAIL}
                  </a>
                  . You can also read more{" "}
                  <Link href="/about">about CostCalc</Link> or browse the{" "}
                  <Link href="/blog">blog</Link>.
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}
