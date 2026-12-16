export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "website-cost-guide-2026",
    title: "What a Website Really Costs in 2026",
    seoTitle: "How Much Does a Website Cost in 2026? A Practical Breakdown",
    description:
      "A plain-English guide to website costs in 2026: what changes the price, which extras are worth paying for, and how to budget without guessing.",
    category: "Web development",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-10",
    readTime: "8 min read",
    image: "/web.png",
    imageAlt: "A laptop showing a modern business website design",
    featured: true,
  },
  {
    slug: "mobile-app-cost-factors",
    title: "What Actually Drives Mobile App Development Costs",
    seoTitle: "Mobile App Development Cost: The Factors That Matter",
    description:
      "Platforms, accounts, payments, backend work and maintenance all move a mobile app budget. Here is how to separate real cost drivers from noise.",
    category: "Mobile apps",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-12",
    readTime: "7 min read",
    image: "/uiux.png",
    imageAlt: "A designer reviewing a mobile app interface on a tablet",
  },
  {
    slug: "how-costcalc-uses-ai",
    title: "How CostCalc Uses AI Without Letting It Invent Prices",
    seoTitle: "How Our AI Project Cost Estimator Works",
    description:
      "A transparent look at the AI-assisted estimating process: what the model reads, what the pricing engine calculates, and where human review still matters.",
    category: "How CostCalc works",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-15",
    readTime: "6 min read",
    image: "/cost.png",
    imageAlt: "A cost estimate dashboard with charts and line items",
  },
  {
    slug: "ecommerce-website-cost-uk",
    title: "How Much Does an Ecommerce Website Cost in the UK?",
    seoTitle: "Ecommerce Website Cost UK: Complete Pricing Guide",
    description:
      "Discover ecommerce website costs in the UK, compare Shopify and WooCommerce, explore running expenses and calculate your online store development budget.",
    category: "Ecommerce",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readTime: "10 min read",
    image: "/img1.png",
    imageAlt:
      "An online store open on a laptop surrounded by parcel boxes and a smartphone",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const relatedLegalPages = [
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];
