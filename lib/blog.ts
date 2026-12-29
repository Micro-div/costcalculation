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

const posts: BlogPost[] = [
  {
    slug: "website-maintenance-cost-uk",
    title: "Website Maintenance Cost UK: A Complete Pricing Guide for 2027",
    seoTitle: "Website Maintenance Cost UK: 2027 Pricing Guide",
    description:
      "See how much website maintenance costs in the UK in 2027: monthly and annual prices, what is included, platform costs, hidden fees and budget examples.",
    category: "Website maintenance",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readTime: "14 min read",
    image: "/b3img1.png",
    imageAlt:
      "A laptop showing website maintenance beside a UK flag mug and a checklist of hosting, updates, security, backups and support, with a £25 to £500+ monthly cost note",
  },
  {
    slug: "5-page-website-cost-uk",
    title: "How Much Does a 5-Page Website Cost in the UK? (2027 Guide)",
    seoTitle: "5 Page Website Cost UK: 2027 Pricing Guide",
    description:
      "See how much a 5-page website costs in the UK in 2027: typical prices, what is included, WordPress and freelancer costs, hidden fees and first-year budgets.",
    category: "Web development",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readTime: "11 min read",
    image: "/b2img1.png",
    imageAlt:
      "Guide graphic showing a five-page business website on a laptop in front of Big Ben and the UK flag, quoting an average UK cost of £500 to £5,000",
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

// Always show the newest published guide first on the blog and every other
// place that reads from this list.
export const blogPosts: BlogPost[] = [...posts].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const relatedLegalPages = [
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];
