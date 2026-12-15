import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { JsonLd, breadcrumbSchema, publisherSchema } from "@/components/content/JsonLd";
import { getPost } from "@/lib/blog";
import { SITE_URL, pageMetadata } from "@/lib/site";

const post = getPost("mobile-app-cost-factors")!;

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
  { id: "why-vary", title: "Why app budgets vary so much" },
  { id: "platforms", title: "One platform or two?" },
  { id: "features", title: "Features that change the scope" },
  { id: "backend", title: "The backend is half the product" },
  { id: "design", title: "Design and usability" },
  { id: "testing", title: "Testing and release" },
  { id: "after-launch", title: "The cost after launch" },
  { id: "brief", title: "A better way to brief an app" },
];

export default function MobileAppCostGuide() {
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
            label: "Mobile app cost calculator",
            href: "/?calculator=mobile#estimator",
            description: "Estimate your app with a location and feature set.",
          },
          {
            label: "What a website really costs",
            href: "/blog/website-cost-guide-2026",
            description: "A budget guide for web projects.",
          },
          {
            label: "All calculators",
            href: "/all-calculators",
            description: "See every project category in one place.",
          },
        ]}
      >
        <p>
          Mobile app quotes are notoriously hard to compare. One team prices a
          polished product with accounts, payments, push notifications and an
          admin panel. Another prices a simple prototype that looks similar in a
          demo but cannot handle real users. Both are called &ldquo;an app&rdquo;.
        </p>
        <p>
          The useful question is not &ldquo;how much does an app cost?&rdquo; but
          &ldquo;what is included in this app, and what has to exist behind the
          screens?&rdquo; This guide covers the decisions that change the answer.
        </p>

        <h2 id="why-vary">Why app budgets vary so much</h2>
        <p>
          An app is a small product, not a single deliverable. It usually
          includes a mobile client, a server or backend, a database, an admin
          interface, third-party services, a release process and ongoing
          maintenance. If any of those pieces are missing from a quote, the
          project is either simpler than it looks or incomplete.
        </p>
        <p>
          Complexity also grows in steps. Adding a second platform, offline
          mode, real-time updates or a payment flow can affect architecture,
          testing and support. That is why a feature list alone is not enough;
          the interactions between features matter.
        </p>

        <h2 id="platforms">One platform or two?</h2>
        <p>
          A native app for iOS and Android means two codebases, two release
          processes and two sets of platform conventions. A cross-platform
          framework can share a large part of the code, but it is not a free
          shortcut: platform-specific behaviour, performance and store
          requirements still need attention.
        </p>
        <p>
          Starting with one platform can be a sensible way to validate the
          product. It also reduces the first release cost and the amount of
          testing required. The trade-off is a narrower initial audience and a
          second launch later.
        </p>

        <h2 id="features">Features that change the scope</h2>
        <p>
          These are the areas that most often move an app from a simple build
          into a larger project:
        </p>
        <ul>
          <li>
            <strong>Accounts and profiles.</strong> Sign-up, sign-in, password
            reset, email verification, roles and permissions.
          </li>
          <li>
            <strong>Payments and subscriptions.</strong> Store billing rules,
            receipts, refunds, failed payments and tax handling.
          </li>
          <li>
            <strong>Messaging, feeds or real-time data.</strong> Notifications,
            presence, ordering and the infrastructure that keeps everything in
            sync.
          </li>
          <li>
            <strong>Media uploads.</strong> Compression, storage, moderation and
            playback add cost quickly.
          </li>
          <li>
            <strong>Offline support.</strong> Conflict resolution and local
            storage are easy to promise and expensive to do well.
          </li>
          <li>
            <strong>Admin tools.</strong> Someone has to manage users, content,
            orders or support requests. That interface is part of the product.
          </li>
        </ul>
        <p>
          A feature that takes a day to demo can take weeks to make reliable
          under real conditions. Ask how each feature behaves when the network
          is slow, a user makes a mistake or a third-party service is down.
        </p>

        <h2 id="backend">The backend is half the product</h2>
        <p>
          The visible app is only the client. A backend handles authentication,
          data storage, business rules, notifications, integrations and
          reporting. It also needs environments for development and production,
          monitoring, backups and security updates.
        </p>
        <p>
          Some projects can use a managed backend or a headless service to move
          faster. Others need custom logic. The right choice depends on the
          product, not on what is fashionable. A clear quote should say which
          services are being used and who pays for them.
        </p>

        <h2 id="design">Design and usability</h2>
        <p>
          Mobile design is not a smaller website. It involves platform
          conventions, touch targets, navigation patterns, empty states, error
          states, onboarding and accessibility. A polished design system can
          reduce build time across many screens, but creating it takes an
          upfront investment.
        </p>
        <p>
          It is usually cheaper to test a flow with a prototype than to rebuild
          it after release. Budget for a few rounds of usability review,
          especially around sign-up, payment and the core daily action.
        </p>

        <h2 id="testing">Testing and release</h2>
        <p>
          App releases need device testing, store assets, privacy disclosures,
          review responses and a plan for updates. A build that works on one
          phone is not the same as a build that works across screen sizes,
          operating system versions and network conditions.
        </p>
        <p>
          Store fees are modest compared with development, but they are
          recurring. Some stores also take a commission on digital sales. Those
          costs belong in the business model, not in a surprise later.
        </p>

        <h2 id="after-launch">The cost after launch</h2>
        <p>
          An app is never finished on launch day. Operating system updates,
          security patches, dependency changes, user feedback and new features
          all require attention. A sensible plan sets aside a monthly amount for
          maintenance, even if it is only a few hours.
        </p>
        <p>
          If a supplier offers &ldquo;free maintenance forever&rdquo;, ask what
          that actually covers. A clear support agreement is more valuable than
          an optimistic promise.
        </p>

        <h2 id="brief">A better way to brief an app</h2>
        <p>
          Describe the user, the problem and the main journey before listing
          features. Then separate the first release from later ideas. A brief
          that says &ldquo;everything in version one&rdquo; is a recipe for a
          long, expensive project.
        </p>
        <p>Useful details to include:</p>
        <ul>
          <li>Who the app is for and what they need to accomplish.</li>
          <li>The single most important user journey.</li>
          <li>Whether you need one platform or both.</li>
          <li>Accounts, payments, notifications and integrations.</li>
          <li>Any existing design, data or backend systems.</li>
          <li>Your launch target and the budget range you can work within.</li>
        </ul>
        <p>
          If you want a quick reference point, the{" "}
          <Link href="/?calculator=mobile#estimator">mobile app cost calculator</Link>{" "}
          turns a short description into a localized range and timeline. It is a
          planning tool, not a fixed quote, but it gives you a number to discuss.
        </p>
      </ArticleLayout>
    </>
  );
}
