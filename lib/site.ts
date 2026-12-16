import type { Metadata } from "next";
import type { IconName } from "@/types";

/**
 * One place for the public site URL, navigation and page-level SEO defaults.
 * Keeping this in a small module means client components can import the nav
 * without pulling the full pricing tables from `constants` into the bundle.
 */
export const SITE_URL = "https://costcalculation-two.vercel.app";
export const SITE_NAME = "CostCalc";
export const SITE_DESCRIPTION =
  "Describe your project in plain language and get a localized cost range, clear scope, timeline and an editable quotation. Free, with no account needed.";
export const CONTACT_EMAIL = "shahzaibrazaq9831@gmail.com";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export interface CalculatorLink {
  label: string;
  shortLabel: string;
  href: string;
  categoryId: string;
  slug: string;
  icon: IconName;
}

/**
 * The estimators all live on the home page. These links deep-link to the
 * estimator with the matching category preselected, so a visitor who clicks
 * "Mobile app cost calculator" lands on the right starting point.
 */
export const calculatorLinks: CalculatorLink[] = [
  {
    label: "Website development cost calculator",
    shortLabel: "Website cost",
    href: "/?calculator=web#estimator",
    categoryId: "web",
    slug: "website-development-cost-calculator",
    icon: "code",
  },
  {
    label: "Mobile app cost calculator",
    shortLabel: "Mobile app cost",
    href: "/?calculator=mobile#estimator",
    categoryId: "mobile",
    slug: "mobile-app-cost-calculator",
    icon: "smartphone",
  },
  {
    label: "Ecommerce cost calculator",
    shortLabel: "Ecommerce cost",
    href: "/?calculator=ecommerce#estimator",
    categoryId: "ecommerce",
    slug: "ecommerce-development-cost-calculator",
    icon: "shopping-bag",
  },
  {
    label: "UI and UX design cost calculator",
    shortLabel: "UI/UX design cost",
    href: "/?calculator=design#estimator",
    categoryId: "design",
    slug: "ui-ux-design-cost-calculator",
    icon: "palette",
  },
  {
    label: "SEO cost calculator",
    shortLabel: "SEO cost",
    href: "/?calculator=seo#estimator",
    categoryId: "seo",
    slug: "seo-cost-calculator",
    icon: "search",
  },
  {
    label: "Social media cost calculator",
    shortLabel: "Social media cost",
    href: "/?calculator=social#estimator",
    categoryId: "social",
    slug: "social-media-cost-calculator",
    icon: "megaphone",
  },
  {
    label: "Branding cost calculator",
    shortLabel: "Branding cost",
    href: "/?calculator=branding#estimator",
    categoryId: "branding",
    slug: "branding-cost-calculator",
    icon: "pen-tool",
  },
  {
    label: "AI project cost calculator",
    shortLabel: "AI project cost",
    href: "/?calculator=ai#estimator",
    categoryId: "ai",
    slug: "ai-project-cost-calculator",
    icon: "bot",
  },
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Calculators",
    links: [
      { label: "All Calculators", href: "/all-calculators" },
      { label: "Website cost", href: "/?calculator=web#estimator" },
      { label: "Mobile app cost", href: "/?calculator=mobile#estimator" },
      { label: "AI project cost", href: "/?calculator=ai#estimator" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
] as const;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}

/** Builds consistent canonical, Open Graph and Twitter metadata per page. */
export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  publishedTime,
  modifiedTime,
  image = "/logo.png",
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: ogType,
      images: [{ url: image, alt: `${SITE_NAME} — ${title}` }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
