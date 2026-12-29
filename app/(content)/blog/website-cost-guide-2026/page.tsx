import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { JsonLd, breadcrumbSchema, publisherSchema } from "@/components/content/JsonLd";
import { getPost } from "@/lib/blog";
import { SITE_URL, pageMetadata } from "@/lib/site";

const post = getPost("website-cost-guide-2026")!;

export const metadata: Metadata = pageMetadata({
  title: post.seoTitle,
  description: post.description,
  path: `/blog/${post.slug}`,
  ogType: "article",
  publishedTime: post.publishedAt,
  modifiedTime: post.updatedAt,
  image: post.image,
});

const toc = [
  { id: "honest-answer", title: "The honest answer is a range" },
  { id: "what-you-pay-for", title: "What you are actually paying for" },
  { id: "cost-drivers", title: "Seven things that move the price" },
  { id: "project-shapes", title: "Three common project shapes" },
  { id: "forgotten-costs", title: "Costs people forget" },
  { id: "brief", title: "How to write a useful brief" },
  { id: "questions", title: "Questions to ask before you hire" },
];

export default function WebsiteCostGuide() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
            {
              "@type": "Article",
              headline: post.title,
              description: post.description,
              image: `${SITE_URL}${post.image}`,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt,
              author: { "@type": "Organization", name: "CostCalc" },
              publisher: publisherSchema(),
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${SITE_URL}/blog/${post.slug}`,
              },
            },
          ],
        }}
      />

      <ArticleLayout
        post={post}
        toc={toc}
        related={[
          {
            label: "Website development cost calculator",
            href: "/?calculator=web#estimator",
            description: "Get a localized range for your own brief.",
          },
          {
            label: "Ecommerce website cost in the UK",
            href: "/blog/ecommerce-website-cost-uk",
            description: "The same budget principles, applied to online stores.",
          },
          {
            label: "All calculators",
            href: "/all-calculators",
            description: "Compare all eight project categories.",
          },
        ]}
      >
        <p>
          Website quotes for the same brief can differ by a factor of five. One
          supplier sees a five-page brochure site; another sees a content
          system, a design system, analytics, accessibility work and a year of
          support. Neither is necessarily wrong. They are pricing different
          projects.
        </p>
        <p>
          That is why a useful cost conversation starts with scope, not a single
          number. This guide breaks down what you are buying, which decisions
          move the budget and how to compare proposals without being misled by
          the headline figure.
        </p>

        <h2 id="honest-answer">The honest answer is a range</h2>
        <p>
          In many markets, a focused brochure site is quoted in the low
          thousands of US dollars, while a custom platform with accounts,
          payments and integrations can reach five figures. Those bands shift
          significantly by country, team size and how much content already
          exists.
        </p>
        <p>
          A range is not a refusal to answer. It is the most accurate thing
          anyone can offer before they understand the work. If a supplier gives
          you an exact price after a ten-minute call, ask what assumptions are
          baked into it. Those assumptions are where the real cost lives.
        </p>

        <h2 id="what-you-pay-for">What you are actually paying for</h2>
        <p>
          A website is not only pages and pixels. A well-run project usually
          includes:
        </p>
        <ul>
          <li>
            <strong>Discovery and planning.</strong> Clarifying the audience,
            the primary action, the pages you need and what success looks like.
          </li>
          <li>
            <strong>Information architecture.</strong> Deciding how content is
            organised, named and linked so visitors can find things.
          </li>
          <li>
            <strong>Design.</strong> A visual system, page layouts and responsive
            behaviour, not just a homepage mockup.
          </li>
          <li>
            <strong>Build and integration.</strong> Templates, forms, a content
            management system, analytics and any third-party services.
          </li>
          <li>
            <strong>Content and quality assurance.</strong> Copy editing, image
            preparation, accessibility checks, browser testing and launch
            checks.
          </li>
          <li>
            <strong>Handover.</strong> Documentation, training and a sensible
            support period after launch.
          </li>
        </ul>
        <p>
          When a quote looks unusually cheap, one of these items is often
          missing or assumed to be your responsibility. That can be a valid
          trade-off, as long as you know it is happening.
        </p>

        <h2 id="cost-drivers">Seven things that move the price</h2>
        <h3>1. The number of unique page types</h3>
        <p>
          Ten pages built from three templates cost less than ten pages that
          each need a custom layout. Pricing usually follows the number of
          distinct layouts and components, not the raw page count.
        </p>
        <h3>2. Custom design versus a theme</h3>
        <p>
          A well-chosen theme can be a sensible starting point. A custom design
          costs more because it involves research, iteration and a design
          system that has to hold up across screen sizes.
        </p>
        <h3>3. Content management needs</h3>
        <p>
          If you want to edit pages, publish articles, manage products or run
          promotions without a developer, the build needs a content model and
          an editing experience. That is real work, even when the CMS itself is
          free.
        </p>
        <h3>4. Integrations</h3>
        <p>
          Booking systems, CRMs, payment providers, email platforms and custom
          APIs all add complexity. Each integration needs configuration, error
          handling and testing. Two integrations are not automatically twice
          the work, but they are rarely free.
        </p>
        <h3>5. Content readiness</h3>
        <p>
          If copy, images and product data are ready, the project moves faster.
          If the team has to write, source or restructure content, that work has
          to be planned and paid for somewhere.
        </p>
        <h3>6. Accessibility and localization</h3>
        <p>
          Accessible navigation, readable contrast, keyboard support and
          translated content all take time. They are worth budgeting for early
          rather than treating them as a cleanup task after launch.
        </p>
        <h3>7. Who does the work</h3>
        <p>
          A solo freelancer, a small studio and a large agency have different
          overheads, review processes and availability. You are paying for
          capacity and accountability as well as production time.
        </p>

        <h2 id="project-shapes">Three common project shapes</h2>
        <p>
          Most website briefs fall into one of three rough shapes. Use these to
          sanity-check a proposal, not as a substitute for a real estimate.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Shape</th>
                <th>Typical scope</th>
                <th>Where budgets grow</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brochure site</td>
                <td>Five to eight pages, contact form, basic SEO</td>
                <td>Custom design, copywriting, multiple languages</td>
              </tr>
              <tr>
                <td>Lead-generation site</td>
                <td>Service pages, landing pages, CRM and analytics</td>
                <td>Campaign variants, tracking, ongoing optimisation</td>
              </tr>
              <tr>
                <td>Platform or store</td>
                <td>Accounts, search, payments, order management</td>
                <td>Integrations, data migration, security and support</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A one-page site can still be complex if it includes a configurator or
          a booking flow. A fifty-page site can be straightforward if every page
          uses the same template. Count features and workflows, not pages.
        </p>

        <h2 id="forgotten-costs">Costs people forget</h2>
        <ul>
          <li>
            <strong>Hosting and domains.</strong> Usually modest, but they are
            recurring and should be owned by you, not locked inside a supplier
            account.
          </li>
          <li>
            <strong>Paid plugins and licences.</strong> Forms, booking tools,
            premium themes and stock images may carry annual fees.
          </li>
          <li>
            <strong>Payment processing.</strong> Stores pay per transaction, and
            some providers charge monthly fees on top.
          </li>
          <li>
            <strong>Maintenance.</strong> Updates, backups, security patches and
            small content changes need a plan. Ignoring them is not free.
          </li>
          <li>
            <strong>Marketing.</strong> A new site does not create demand by
            itself. SEO, ads and content are separate budgets.
          </li>
        </ul>

        <h2 id="brief">How to write a useful brief</h2>
        <p>
          You do not need a technical specification. You do need enough detail
          for someone to understand the shape of the work. A useful brief
          answers:
        </p>
        <ol>
          <li>What the business does and who the site is for.</li>
          <li>The main action you want a visitor to take.</li>
          <li>The pages or sections you know you need.</li>
          <li>Whether you have content, images and branding ready.</li>
          <li>Any integrations, accounts or payment requirements.</li>
          <li>Your target launch window and budget range.</li>
          <li>Who will maintain the site after launch.</li>
        </ol>
        <p>
          If you are unsure about a technical choice, say so. A good supplier
          will explain the trade-offs instead of using jargon to close the
          conversation.
        </p>

        <h2 id="questions">Questions to ask before you hire</h2>
        <ul>
          <li>What exactly is included in this price, and what is excluded?</li>
          <li>Who owns the domain, hosting, code and content at the end?</li>
          <li>How many rounds of feedback are included?</li>
          <li>What happens if the scope changes after kick-off?</li>
          <li>What is the support arrangement after launch?</li>
          <li>Can you show a project with a similar scope and explain the decisions?</li>
        </ul>
        <p>
          The answers matter more than the final number. A clear supplier with a
          slightly higher quote can be the cheaper option over the life of the
          site.
        </p>
        <p>
          If you want a starting point for your own budget, the{" "}
          <Link href="/?calculator=web#estimator">website development calculator</Link>{" "}
          turns a short description into a localized range, scope and timeline.
          It is free, and you can adjust the result before you talk to anyone.
        </p>
      </ArticleLayout>
    </>
  );
}
