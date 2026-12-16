import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/common/Icon";
import { ContactForm } from "@/components/content/ContactForm";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { PageHero } from "@/components/content/PageHero";
import { CONTACT_EMAIL, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact CostCalc — Questions, Feedback and Corrections",
  description:
    "Get in touch about an estimate, a content correction or a privacy request. Contact CostCalc by email, with clear guidance on what to include.",
  path: "/contact",
});

const faqs = [
  {
    question: "Do I need an account to use CostCalc?",
    answer:
      "No. There is no sign-up, password or profile. You can describe a project and generate an estimate straight away.",
  },
  {
    question: "Can you turn my estimate into a fixed quote?",
    answer:
      "CostCalc is not a contractor and does not sell development services. The estimate is a planning range, not a binding quotation. A freelancer or agency can use it as a starting point for their own proposal.",
  },
  {
    question: "Why does my estimate look different from a local quote?",
    answer:
      "Rate tables, taxes, team costs and project assumptions vary. CostCalc uses published rate cards and country multipliers, while a local supplier may price for their own overheads, timeline and risk. Treat the estimate as a reference point and compare the scope, not just the total.",
  },
  {
    question: "How do I report a mistake or a broken page?",
    answer:
      "Email us with the page address, what you expected to happen and what you saw instead. Screenshots help. For estimate issues, include the category and location you selected, but do not send passwords or payment details.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ]),
            {
              "@type": "ContactPage",
              name: "Contact CostCalc",
              url: `${SITE_URL}/contact`,
              mainEntity: {
                "@type": "Organization",
                name: "CostCalc",
                url: SITE_URL,
                email: CONTACT_EMAIL,
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  email: CONTACT_EMAIL,
                  availableLanguage: ["English"],
                },
              },
            },
          ],
        }}
      />

      <PageHero
        eyebrow="Contact Us"
        title="Questions, corrections and honest feedback are welcome."
        description="CostCalc is a small independent project. If something is unclear, incorrect or not working, tell us what you found and we will look into it."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-7 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <section
            aria-labelledby="contact-form-heading"
            className="rounded-[24px] border border-[#e7e4eb] bg-white p-6 shadow-[0_7px_25px_rgba(34,29,49,0.035)] sm:p-9"
          >
            <h2
              id="contact-form-heading"
              className="text-2xl font-bold tracking-[-0.04em] text-[#201d27]"
            >
              Send a message
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#6b6573]">
              Fill in the fields below and your email app will open with a
              ready-to-send draft. Nothing is submitted to this website.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </section>

          <aside className="flex flex-col gap-5">
            <div className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                Direct email
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=CostCalc%20enquiry`}
                className="mt-2 inline-flex items-center gap-2 break-all text-sm font-bold text-[#5b48c9] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
              >
                <Icon name="file-text" className="h-4 w-4 shrink-0" />
                {CONTACT_EMAIL}
              </a>
              <p className="mt-3 text-sm leading-6 text-[#77727e]">
                We read every message. Replies can take a few days, especially
                for detailed estimate questions.
              </p>
              <p className="mt-3 text-xs leading-5 text-[#8b8594]">
                CostCalc does not offer a phone support line or in-person
                meetings.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8594]">
                Helpful details to include
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#625d6a]">
                {[
                  "The page address where the problem happened.",
                  "What you expected and what you saw instead.",
                  "The calculator category and location, if relevant.",
                  "For privacy requests, the email or estimate link involved.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon
                      name="check"
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#258764]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#e2dcf4] bg-[#f7f5ff] p-5">
              <p className="text-sm font-bold text-[#3a2f73]">
                Read the policies first
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#625d6a]">
                Many questions about data, estimates and content are answered
                there.
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms and Conditions", href: "/terms-and-conditions" },
                  { label: "Disclaimer", href: "/disclaimer" },
                  { label: "Editorial Policy", href: "/editorial-policy" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-semibold text-[#5b48c9] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section aria-labelledby="contact-faq" className="mt-12 sm:mt-16">
          <h2
            id="contact-faq"
            className="text-2xl font-bold tracking-[-0.04em] text-[#201d27] sm:text-3xl"
          >
            Common questions
          </h2>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#e7e4eb] bg-white p-5 shadow-[0_7px_25px_rgba(34,29,49,0.035)]"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-bold text-[#302c37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]">
                  {faq.question}
                  <Icon
                    name="chevron-down"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9b93ad] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-[#6b6573]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
      </div>
    </>
  );
}
