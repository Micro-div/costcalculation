import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { JsonLd, breadcrumbSchema, publisherSchema } from "@/components/content/JsonLd";
import { getPost } from "@/lib/blog";
import { SITE_URL, pageMetadata } from "@/lib/site";

const post = getPost("how-costcalc-uses-ai")!;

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
  { id: "two-jobs", title: "Two jobs, kept separate" },
  { id: "extraction", title: "What the AI extracts" },
  { id: "pricing", title: "How the price is calculated" },
  { id: "location", title: "Why location changes the result" },
  { id: "limits", title: "What the estimate cannot know" },
  { id: "better-input", title: "How to get a better estimate" },
  { id: "privacy", title: "What happens to your text" },
];

export default function HowCostCalcUsesAi() {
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
            label: "All calculators",
            href: "/all-calculators",
            description: "Try the estimator for your project type.",
          },
          {
            label: "Editorial Policy",
            href: "/editorial-policy",
            description: "How we research and review content.",
          },
          {
            label: "Privacy Policy",
            href: "/privacy-policy",
            description: "How project text and estimates are handled.",
          },
        ]}
      >
        <p>
          &ldquo;AI-powered&rdquo; can mean almost anything. It might mean a
          chatbot that guesses a price, a model trained on anonymous invoices,
          or a thin wrapper around a spreadsheet. CostCalc uses AI for a narrow,
          specific job: reading your project description and turning it into
          structured requirements.
        </p>
        <p>
          The prices themselves come from a rule-based engine. That separation
          is the most important design decision in the product, and it is worth
          explaining clearly.
        </p>

        <h2 id="two-jobs">Two jobs, kept separate</h2>
        <p>
          There are two questions in any estimate. First: what is this project?
          Second: what does that kind of project cost in this market? They are
          different problems, and mixing them is how AI-generated prices become
          unreliable.
        </p>
        <p>
          CostCalc gives the first question to a language model and the second
          to deterministic rate tables. The model is never shown a price list,
          a budget range or an example amount. It cannot anchor on a number
          because it is not given one.
        </p>

        <h2 id="extraction">What the AI extracts</h2>
        <p>
          When you describe a project, the model returns a structured analysis.
          Depending on the brief, that includes:
        </p>
        <ul>
          <li>The kind of project: software, a service or physical work.</li>
          <li>A category and a short project title.</li>
          <li>Features and deliverables it can identify.</li>
          <li>Quantities you actually stated, such as rooms, units or acres.</li>
          <li>A size and quality signal, when the description supports one.</li>
          <li>A location hint, such as a city or country.</li>
          <li>Assumptions and a short scope outline.</li>
        </ul>
        <p>
          The model is also allowed to say &ldquo;I need more information&rdquo;.
          If the description is only a business name or a bare project type, it
          asks a short question instead of inventing details. That behaviour is
          deliberate: a confident guess is worse than a useful question.
        </p>

        <h2 id="pricing">How the price is calculated</h2>
        <p>
          Once the requirements are structured, the pricing engine applies a
          fixed sequence:
        </p>
        <ol>
          <li>
            <strong>Base rate.</strong> The category has a baseline cost and
            effort estimate.
          </li>
          <li>
            <strong>Scope and features.</strong> Feature add-ons and per-unit
            rates are added for the work the brief describes.
          </li>
          <li>
            <strong>Size and quality multipliers.</strong> A focused build, a
            standard build and a complex build are priced differently, as are
            essential, standard and premium quality levels.
          </li>
          <li>
            <strong>Location.</strong> A country multiplier, city multiplier,
            currency conversion and local tax assumption adjust the result.
          </li>
          <li>
            <strong>Contingency.</strong> A buffer is added so the range reflects
            normal project uncertainty.
          </li>
        </ol>
        <p>
          Because every step is visible in the app, the result can be explained.
          You can see the line items, the assumptions and the date the pricing
          tables were last reviewed. If a rate changes, the estimate changes for
          a reason you can inspect.
        </p>

        <h2 id="location">Why location changes the result</h2>
        <p>
          The same website does not cost the same in every city. Labour rates,
          local taxes, market expectations and operating costs differ. CostCalc
          uses a country baseline with a city adjustment, then converts from a
          USD base into the local currency.
        </p>
        <p>
          This is an approximation, not a survey of every supplier in your area.
          It is most useful for comparing relative budgets and for setting a
          range before you request local quotes.
        </p>

        <h2 id="limits">What the estimate cannot know</h2>
        <p>
          No estimator can see your site, your team, your existing systems or
          the quality of your content. A preliminary estimate cannot replace:
        </p>
        <ul>
          <li>A detailed technical discovery for a complex platform.</li>
          <li>An on-site inspection for construction or fit-out work.</li>
          <li>A legal, tax or financial review.</li>
          <li>A supplier&rsquo;s own assessment of risk, availability and profit.</li>
        </ul>
        <p>
          Treat the result as a well-structured starting point. The{" "}
          <Link href="/disclaimer">Disclaimer</Link> explains the limits in more
          detail.
        </p>

        <h2 id="better-input">How to get a better estimate</h2>
        <p>
          The quality of the output depends on the quality of the brief. A few
          extra details make a noticeable difference:
        </p>
        <ul>
          <li>Say what the project is for, not only what it is.</li>
          <li>Mention the main features or deliverables you need.</li>
          <li>Include quantities: pages, products, rooms, users or locations.</li>
          <li>Name the city or country if you have a target market.</li>
          <li>Separate must-haves from ideas for later.</li>
        </ul>
        <p>
          You can also choose the size and quality yourself before generating
          the estimate. That is useful when you know the brief is ambitious but
          the description does not make it obvious.
        </p>

        <h2 id="privacy">What happens to your text</h2>
        <p>
          Your description is sent to our server and then to the AI provider so
          the requirements can be extracted. The API key stays on the server and
          is never exposed to the browser. Estimates you save are stored in your
          browser; share links store the generated estimate on the server for 30
          days.
        </p>
        <p>
          Do not include passwords, payment details, personal data about other
          people or confidential information in a project description. The{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> explains the data
          flow, retention periods and the third-party services involved.
        </p>
        <p>
          If that approach makes sense to you, you can{" "}
          <Link href="/#estimator">start an estimate</Link> or read more{" "}
          <Link href="/about">about CostCalc</Link>.
        </p>
      </ArticleLayout>
    </>
  );
}
