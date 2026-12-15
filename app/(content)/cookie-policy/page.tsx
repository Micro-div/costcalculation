import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/content/LegalPage";
import { JsonLd, breadcrumbSchema } from "@/components/content/JsonLd";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy — Cookies and Local Storage on CostCalc",
  description:
    "Which cookies and browser storage CostCalc uses, why saved estimates live in local storage, and what changes if Google AdSense advertising is enabled.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />
      <LegalPage
        eyebrow="Legal"
        title="Cookie Policy"
        description="CostCalc uses very little browser storage. This page lists what is stored, why it exists and how to remove it, including what would change if advertising is enabled."
        updated="15 December 2026"
        breadcrumbs={[{ label: "Cookie Policy" }]}
        related={[
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms and Conditions", href: "/terms-and-conditions" },
          { label: "Disclaimer", href: "/disclaimer" },
          { label: "Contact Us", href: "/contact" },
        ]}
        intro={
          <>
            <p>
              Cookies are small text files a website can ask your browser to
              store. Local storage is a similar browser feature with a larger
              capacity. CostCalc currently uses local storage for saved estimates
              and does not set its own tracking or advertising cookies.
            </p>
          </>
        }
        sections={[
          {
            id: "what-we-use",
            title: "1. Storage used by CostCalc",
            content: (
              <>
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Purpose</th>
                        <th>Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>costcalc-history</code>
                        </td>
                        <td>Local storage</td>
                        <td>
                          Stores estimates and quotation drafts you choose to
                          save in the History panel, so they remain available on
                          the same browser.
                        </td>
                        <td>Until you delete it or clear browser storage</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  The app does not set account cookies, session cookies,
                  analytics cookies or advertising cookies. There is no login,
                  so there is no authentication cookie to manage.
                </p>
                <p>
                  A share link adds an <code>estimate</code> query parameter to
                  the URL. That is part of the address, not a cookie. The estimate
                  it points to is stored on the server for 30 days.
                </p>
              </>
            ),
          },
          {
            id: "server-side",
            title: "2. Server-side rate limiting",
            content: (
              <>
                <p>
                  To protect the AI routes from abuse, the server creates a
                  short-lived counter keyed to the client&rsquo;s request. On
                  Vercel this uses the trusted <code>x-real-ip</code> header. The
                  counter is not a cookie and is not stored in your browser, and
                  it expires with the rate-limit window, typically one minute.
                </p>
                <p>
                  Our hosting provider may process standard request logs for
                  security and operations. Those logs are separate from the
                  browser storage described on this page.
                </p>
              </>
            ),
          },
          {
            id: "third-party",
            title: "3. Third-party cookies",
            content: (
              <>
                <p>
                  CostCalc does not currently include third-party advertising or
                  analytics scripts that set cookies. Some pages load photographs
                  from Unsplash through the image pipeline; that request is for an
                  image and is not used by us to build a profile of you.
                </p>
                <p>
                  If this changes, the relevant providers and purposes will be
                  listed here before the scripts are enabled.
                </p>
              </>
            ),
          },
          {
            id: "advertising",
            title: "4. If advertising is enabled",
            content: (
              <>
                <p>
                  CostCalc is preparing to support Google AdSense. If AdSense or
                  another advertising partner is enabled, Google and its partners
                  may set cookies or use similar technologies to measure ad
                  performance and, where permitted, personalise advertising.
                </p>
                <p>
                  Google explains its use of advertising data at{" "}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    policies.google.com/technologies/ads
                  </a>
                  . You can control personalised advertising through{" "}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Ads Settings
                  </a>
                  .
                </p>
                <p>
                  Where consent is required, we will ask before setting
                  non-essential advertising storage and will provide a way to
                  change your choice. Advertising will not affect the estimate
                  calculation or the editorial content.
                </p>
              </>
            ),
          },
          {
            id: "manage",
            title: "5. How to manage or delete storage",
            content: (
              <>
                <p>
                  You can clear saved estimates from the History panel inside the
                  app, or remove site data from your browser settings. The exact
                  menu depends on the browser:
                </p>
                <ul>
                  <li>Chrome: Settings → Privacy and security → Third-party cookies / Site data.</li>
                  <li>Firefox: Settings → Privacy &amp; Security → Cookies and Site Data.</li>
                  <li>Safari: Settings → Privacy → Manage Website Data.</li>
                  <li>Edge: Settings → Cookies and site permissions → Manage and delete cookies and site data.</li>
                </ul>
                <p>
                  Clearing local storage removes saved history from that browser.
                  It does not affect share links, which are stored on the server
                  and expire after 30 days.
                </p>
              </>
            ),
          },
          {
            id: "do-not-track",
            title: "6. Do Not Track and consent signals",
            content: (
              <>
                <p>
                  Browsers and some regions provide global privacy signals. The
                  site does not currently run advertising or analytics scripts that
                  would need to respond to them. If advertising is enabled, we will
                  apply the consent signals required in the regions we serve.
                </p>
              </>
            ),
          },
          {
            id: "changes",
            title: "7. Changes to this policy",
            content: (
              <>
                <p>
                  We will update this page if the storage we use changes, including
                  when advertising is enabled. The revision date at the top shows
                  the latest version.
                </p>
              </>
            ),
          },
          {
            id: "contact",
            title: "8. Contact",
            content: (
              <>
                <p>
                  Questions about cookies or stored data can be sent to{" "}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Cookie%20question`}>
                    {CONTACT_EMAIL}
                  </a>
                  . See the{" "}
                  <Link href="/privacy-policy">Privacy Policy</Link> for the wider
                  picture of how data is handled.
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}
