import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/content/LegalPage";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer — Estimates, AI and Professional Advice",
  description:
    "CostCalc estimates are planning ranges, not fixed quotations. Read the limits of the AI, the pricing data and the situations that need professional review.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Disclaimer", path: "/disclaimer" },
        ])}
      />
      <LegalPage
        eyebrow="Legal"
        title="Disclaimer"
        description="CostCalc is a planning tool. This page explains the limits of its estimates, the role of AI and the decisions that still need a qualified professional."
        updated="15 December 2026"
        breadcrumbs={[{ label: "Disclaimer" }]}
        related={[
          { label: "Terms and Conditions", href: "/terms-and-conditions" },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Editorial Policy", href: "/editorial-policy" },
          { label: "Contact Us", href: "/contact" },
        ]}
        sections={[
          {
            id: "general",
            title: "1. General information only",
            content: (
              <>
                <p>
                  The content and estimates on CostCalc are provided for general
                  information and project planning. They are not tailored to your
                  financial situation, legal obligations, safety requirements or
                  specific site conditions.
                </p>
                <p>
                  You should verify any figure that matters to a real decision.
                  That may mean getting a written supplier quote, a professional
                  assessment or advice from a qualified adviser.
                </p>
              </>
            ),
          },
          {
            id: "estimates",
            title: "2. Estimates are approximate",
            content: (
              <>
                <p>
                  An estimate is a range, not a promise. It can be affected by
                  incomplete input, changing supplier rates, currency movements,
                  local taxes, material costs, scope changes and the quality of
                  the work quoted.
                </p>
                <p>
                  The app shows the date its pricing tables were last reviewed.
                  Rates can change after that date, so an older estimate may no
                  longer reflect the current market.
                </p>
                <p>
                  No estimate on this site is a binding offer. Always request a
                  written quotation before committing to a project.
                </p>
              </>
            ),
          },
          {
            id: "ai",
            title: "3. AI limitations",
            content: (
              <>
                <p>
                  CostCalc uses a language model to read project descriptions and
                  extract requirements. AI can misunderstand ambiguous text,
                  overlook context and make confident-sounding mistakes. It can
                  also return incomplete details if a brief is vague.
                </p>
                <p>
                  The model does not set prices. Amounts are calculated by
                  rule-based rate tables. However, if the extracted requirements
                  are wrong, the calculated estimate will be wrong too. Review the
                  scope and assumptions before relying on a result.
                </p>
                <p>
                  Chat replies are conversational guidance, not professional
                  advice. Do not treat them as a substitute for a detailed
                  proposal.
                </p>
              </>
            ),
          },
          {
            id: "no-advice",
            title: "4. No professional advice",
            content: (
              <>
                <p>
                  CostCalc does not provide legal, tax, financial, accounting,
                  architectural, engineering, safety or investment advice.
                  Nothing on the site creates a client, fiduciary or professional
                  relationship.
                </p>
                <p>
                  For construction, fit-out, infrastructure, safety-critical
                  systems or regulated work, consult a qualified professional and
                  arrange an on-site inspection before making decisions.
                </p>
              </>
            ),
          },
          {
            id: "physical",
            title: "5. Physical projects need inspection",
            content: (
              <>
                <p>
                  The estimator can handle physical categories such as
                  construction, farm work, venues and roads using per-unit rates.
                  Those rates cannot account for ground conditions, permits,
                  access, utilities, structural requirements or local labour
                  availability.
                </p>
                <p>
                  A physical project estimate is a rough planning reference only.
                  A qualified contractor or surveyor should assess the actual site.
                </p>
              </>
            ),
          },
          {
            id: "external",
            title: "6. External links",
            content: (
              <>
                <p>
                  CostCalc links to third-party websites and services for
                  reference, including AI, hosting and privacy resources. We do not
                  control those sites and are not responsible for their content,
                  accuracy or practices.
                </p>
              </>
            ),
          },
          {
            id: "advertising",
            title: "7. Advertising and independence",
            content: (
              <>
                <p>
                  CostCalc does not currently display third-party advertising and
                  does not currently use affiliate links. If advertising or
                  affiliate links are added, they will be disclosed clearly and
                  will not change the editorial standards described in our{" "}
                  <Link href="/editorial-policy">Editorial Policy</Link>.
                </p>
                <p>
                  Advertisers do not review, approve or influence estimates,
                  articles or policy content.
                </p>
              </>
            ),
          },
          {
            id: "results",
            title: "8. No guarantee of results",
            content: (
              <>
                <p>
                  We do not guarantee that a project can be delivered for the
                  estimated amount, within the shown timeline or with the listed
                  scope. We also do not guarantee that the site will be
                  uninterrupted, error-free or available at a particular time.
                </p>
                <p>
                  Your use of the service and reliance on any result is at your own
                  discretion and risk.
                </p>
              </>
            ),
          },
          {
            id: "contact",
            title: "9. Questions",
            content: (
              <>
                <p>
                  If something on this page is unclear, contact{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Disclaimer%20question`}>
                    {CONTACT_EMAIL}
                  </a>
                  . For the full rules of use, read the{" "}
                  <Link href="/terms-and-conditions">Terms and Conditions</Link>.
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}
