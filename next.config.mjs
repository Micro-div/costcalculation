/** @type {import('next').NextConfig} */
const nextConfig = {
  // IMPORTANT: no `output: 'export'` here. Static export removes API routes
  // (app/api/analyze, app/api/chat, app/api/share/[id]), which are required
  // for AI analysis and share links. Deploy as a normal Next.js app (Vercel
  // default).

  // NOTE: do NOT re-add `experimental: { workerThreads: false, cpus: 1 }`.
  // Limiting the build to one CPU makes Next.js 15.3 race its own trace
  // collection on Windows and the build dies with ENOENT on
  // pages-manifest.json / middleware-manifest.json before emitting output.
  // The default worker pool builds reliably here and on Vercel.

  // The showcase photos are served from Unsplash; Next.js optimizes and
  // caches them through the image pipeline.
  images: {
    // AVIF first, then WebP: both are materially smaller than JPEG/PNG for the
    // showcase photos, and Next caches the optimized result.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/blog/mobile-app-cost-factors",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/how-costcalc-uses-ai",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/website-cost-guide-2026",
        destination: "/blog",
        permanent: true,
      },
    ];
  },

  // Specify the path if your app is not deployed at the root of your domain.
  // basePath: '/',

  // Optional: Change links `/me` -> `/me/` and emit `/me.html` -> `/me/index.html`
  // trailingSlash: true,

  // Optional: Prevent automatic `/me` -> `/me/`, instead preserve `href`
  // skipTrailingSlashRedirect: true,

  // Optional: Change the output directory `out` -> `dist`.
  // distDir: 'dist',
};

export default nextConfig;