import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── Image optimization ───────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      // Add Supabase storage domain when ready
      // { protocol: "https", hostname: "*.supabase.co" },
    ],
  },

  // ─── Headers for SEO & Security ──────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options",         value: "DENY" },
          { key: "X-XSS-Protection",        value: "1; mode=block" },
          { key: "Referrer-Policy",          value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  // ─── Redirects ────────────────────────────────────────────────────
  async redirects() {
    return [
      // Friendly redirects
      { source: "/catalogo-b2b", destination: "/venta-mayorista", permanent: true },
      { source: "/sobre-nosotros", destination: "/nosotros",        permanent: true },
    ];
  },

  // ─── Compression ─────────────────────────────────────────────────
  compress: true,

  // ─── Output ──────────────────────────────────────────────────────
  // Uncomment for static export (Vercel/Netlify):
  // output: "standalone",
};

export default nextConfig;
