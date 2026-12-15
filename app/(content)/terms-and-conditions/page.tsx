import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/content/LegalPage";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions for Using CostCalc",
  description:
    "The rules for using CostCalc: what the estimate is and is not, acceptable use, intellectual property, third-party services and the limits of our liability.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms-and-conditions" },
        ])}
      />
      <LegalPage
        eyebrow="Legal"
        title="Terms and Conditions"
        description="These terms govern your use of CostCalc. They explain what the service does, what it does not promise and how we expect the site to be used."
        updated="15 December 2026"
        breadcrumbs={[{ label: "Terms and Conditions" }]}
        related={[
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Disclaimer", href: "/disclaimer" },
          { label: "Cookie Policy", href: "/cookie-policy" },
          { label: "Contact Us", href: "/contact" },
        ]}
        intro={
          <>
            <p>
              By accessing or using CostCalc, you agree to these terms. If you do
              not agree, please do not use the site. The service is free to use
              and does not require an account.
            </p>
          </>
        }
        sections={[
          {
            id: "service",
            title: "1. The service",
            content: (
              <>
                <p>
                  CostCalc turns a project description into a preliminary cost
                  range, a scope outline, a timeline and an editable quotation. It
                  combines AI-assisted requirement extraction with rule-based
                  pricing tables and location multipliers.
                </p>
                <p>
                  The service is provided for general planning and information. It
                  is not a marketplace, a recruitment service, a payment platform
                  or a professional advisory service.
                </p>
              </>
            ),
          },
          {
            id: "estimates",
            title: "2. Estimates are not offers or quotations",
            content: (
              <>
                <p>
                  Every result is an estimate based on the information you
                  provide and the pricing assumptions in the app. It is not a
                  binding offer, a fixed quotation, a contract or a guarantee that
                  any supplier will perform the work for that amount.
                </p>
                <p>
                  Actual prices depend on the final scope, the supplier, local
                  market conditions, taxes, materials, availability and a detailed
                  assessment of the work. Physical projects may require an on-site
                  inspection. Always obtain a written quotation before committing
                  to a purchase or contract.
                </p>
              </>
            ),
          },
          {
            id: "no-advice",
            title: "3. No professional advice",
            content: (
              <>
                <p>
                  CostCalc does not provide legal, tax, financial, accounting,
                  architectural, engineering, safety or investment advice. The
                  content and estimates are general information only.
                </p>
                <p>
                  You are responsible for obtaining appropriate professional
                  advice before making a decision with legal, financial, safety or
                  regulatory consequences.
                </p>
              </>
            ),
          },
          {
            id: "acceptable-use",
            title: "4. Your responsibilities and acceptable use",
            content: (
              <>
                <p>You agree to use the service lawfully and responsibly. You must not:</p>
                <ul>
                  <li>
                    Submit content that is illegal, abusive, threatening,
                    defamatory, discriminatory or infringing.
                  </li>
                  <li>
                    Attempt to access another person&rsquo;s data, bypass rate
                    limits, probe the server or interfere with the service.
                  </li>
                  <li>
                    Use automated tools to scrape, overload or reverse engineer the
                    site, except as permitted by law.
                  </li>
                  <li>
                    Upload or send malware, spam or content designed to manipulate
                    the AI system.
                  </li>
                  <li>
                    Use the service to create estimates for fraudulent or
                    misleading purposes.
                  </li>
                </ul>
                <p>
                  We may suspend or restrict access where we reasonably believe
                  these rules have been broken or where necessary to protect the
                  service.
                </p>
              </>
            ),
          },
          {
            id: "your-content",
            title: "5. Your content",
            content: (
              <>
                <p>
                  You keep ownership of the project descriptions, messages and
                  other content you submit. You grant us a limited licence to
                  process that content for the purpose of providing the service:
                  extracting requirements, generating an estimate, responding in
                  the chat and storing a share link when you request one.
                </p>
                <p>
                  You are responsible for ensuring you have the right to share the
                  content you submit and that it does not contain confidential
                  information you are not authorised to disclose.
                </p>
              </>
            ),
          },
          {
            id: "ai",
            title: "6. AI-assisted features",
            content: (
              <>
                <p>
                  Some features use a third-party language model to interpret a
                  project description or to generate a chat reply. AI output can be
                  incomplete, inaccurate or unexpected. It is not a substitute for
                  human review.
                </p>
                <p>
                  The model is not used to set prices. Amounts are produced by the
                  pricing engine. Even so, an estimate can be wrong if the input
                  is vague, if a rate table is out of date or if the project has
                  requirements that the estimator does not capture.
                </p>
              </>
            ),
          },
          {
            id: "ip",
            title: "7. Intellectual property",
            content: (
              <>
                <p>
                  The CostCalc name, logo, design, text, pricing structure, code
                  and other site materials are owned by the site operator or used
                  with permission. You may view and use the site for its intended
                  purpose.
                </p>
                <p>
                  You may not copy, republish, sell, sublicense or create a
                  competing dataset from the site&rsquo;s content or rate tables
                  without written permission, except where the law expressly
                  allows it.
                </p>
                <p>
                  Estimates and quotations you generate are yours to use for your
                  own project planning. You are responsible for checking them
                  before relying on them.
                </p>
              </>
            ),
          },
          {
            id: "third-parties",
            title: "8. Third-party services and links",
            content: (
              <>
                <p>
                  The service depends on third-party providers for AI processing,
                  storage, hosting and images. Their availability and terms are
                  outside our control. We are not responsible for third-party
                  sites, services or content linked from CostCalc.
                </p>
                <p>
                  If a provider changes its terms, pricing or availability, parts
                  of the service may change or become unavailable.
                </p>
              </>
            ),
          },
          {
            id: "availability",
            title: "9. Availability and changes",
            content: (
              <>
                <p>
                  We aim to keep the service available, but we do not guarantee
                  uninterrupted or error-free access. We may modify, suspend or
                  discontinue features, including the estimator, chat, share links
                  or quotation tools.
                </p>
                <p>
                  Share links expire after 30 days. Saved history is stored in
                  your browser and can be lost if you clear your storage or use a
                  different device. We are not able to restore local history.
                </p>
              </>
            ),
          },
          {
            id: "disclaimer",
            title: "10. Disclaimers",
            content: (
              <>
                <p>
                  To the maximum extent permitted by law, the service is provided
                  &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
                  warranties of any kind, whether express or implied, including
                  warranties of accuracy, fitness for a particular purpose,
                  merchantability or non-infringement.
                </p>
                <p>
                  We do not warrant that an estimate will match a supplier&rsquo;s
                  price, that a project can be completed within the shown range, or
                  that the site will always be available.
                </p>
              </>
            ),
          },
          {
            id: "liability",
            title: "11. Limitation of liability",
            content: (
              <>
                <p>
                  To the maximum extent permitted by law, the site operator and its
                  contributors will not be liable for indirect, incidental,
                  special, consequential or punitive damages, or for lost profits,
                  lost revenue, lost data, business interruption or reliance on an
                  estimate.
                </p>
                <p>
                  Where liability cannot be excluded, it is limited to the amount
                  you paid to use the service, which is zero for the free features.
                  Nothing in these terms limits liability that cannot lawfully be
                  limited.
                </p>
              </>
            ),
          },
          {
            id: "indemnity",
            title: "12. Indemnity",
            content: (
              <>
                <p>
                  You agree to indemnify and hold harmless the site operator from
                  claims, losses and expenses arising from your misuse of the
                  service, your content, or your breach of these terms, to the
                  extent permitted by law.
                </p>
              </>
            ),
          },
          {
            id: "governing-law",
            title: "13. Governing law",
            content: (
              <>
                <p>
                  These terms are governed by the laws applicable in the
                  jurisdiction where the site operator is established, without
                  regard to conflict-of-law rules. Any dispute will be handled by
                  the courts with jurisdiction in that location, unless mandatory
                  consumer law gives you another forum.
                </p>
              </>
            ),
          },
          {
            id: "changes",
            title: "14. Changes to these terms",
            content: (
              <>
                <p>
                  We may update these terms as the service changes. The revision
                  date at the top of the page shows the current version. Continued
                  use after a change means you accept the updated terms.
                </p>
              </>
            ),
          },
          {
            id: "contact",
            title: "15. Contact",
            content: (
              <>
                <p>
                  Questions about these terms can be sent to{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Terms%20question`}>
                    {CONTACT_EMAIL}
                  </a>
                  . For product support, use the{" "}
                  <Link href="/contact">Contact Us</Link> page.
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}
