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
