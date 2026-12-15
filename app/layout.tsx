import type { Metadata, Viewport } from "next";
import { OffscreenAnimations } from "@/components/common/OffscreenAnimations";
import { JsonLd } from "@/components/content/JsonLd";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CostCalc — AI Project Cost Estimator",
    template: "%s | CostCalc",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "CostCalc" }],
  creator: "CostCalc",
  publisher: "CostCalc",
  category: "Business",
  keywords: [
    "project cost estimator",
    "AI cost estimation",
    "website cost calculator",
    "mobile app cost calculator",
    "project quotation",
    "localized project pricing",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "CostCalc — AI Project Cost Estimator",
    description: SITE_DESCRIPTION,
    images: [{ url: "/logo.png", alt: "CostCalc logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CostCalc — AI Project Cost Estimator",
    description: SITE_DESCRIPTION,
    images: ["/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d1a25",
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
      description:
        "CostCalc turns a plain-language project description into a localized cost range, scope, timeline and editable quotation.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Always start at the top instead of restoring an old scroll position.
            This inline script runs while the HTML is parsed, before the browser
            would restore the previous position. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{history.scrollRestoration='manual'}catch(e){}",
          }}
        />
        <JsonLd data={siteSchema} />
        {children}
        <OffscreenAnimations />
      </body>
    </html>
  );
}
