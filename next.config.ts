import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

// Content-Security-Policy: only our own scripts plus Razorpay's checkout; only known video hosts may be framed.
// Next.js needs inline scripts for hydration, so script-src keeps 'unsafe-inline' (a nonce-based policy would make every page dynamic).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${dev ? "'unsafe-eval' " : ""}https://checkout.razorpay.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' https:",
  "connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com" + (dev ? " ws: wss:" : ""),
  "frame-src https://api.razorpay.com https://checkout.razorpay.com https://www.youtube-nocookie.com https://player.vimeo.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // payment is delegated to Razorpay's checkout frame; camera/mic/location stay off
  { key: "Permissions-Policy", value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.razorpay.com" "https://api.razorpay.com")' },
  // allow-popups keeps UPI / bank redirect windows working
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false, // never ship source maps to visitors
  images: { formats: ["image/avif", "image/webp"] },
  // Pages that moved when services and solutions became one section (/solutions is now a part of /services), and pages the company profile does not back.
  async redirects() {
    return [
      { source: "/solutions", destination: "/services#solutions", permanent: true },
      { source: "/work", destination: "/services", permanent: true },
      { source: "/work/:slug", destination: "/services", permanent: true },
      { source: "/about/team", destination: "/about/leadership", permanent: true },
      { source: "/about/journey", destination: "/about/how-we-work", permanent: true },
      { source: "/services/software-web-development", destination: "/services", permanent: true },
      { source: "/services/it-solutions", destination: "/services", permanent: true },
      { source: "/services/staff-augmentation", destination: "/services/resource-alignment-staffing", permanent: true },
      { source: "/services/it-skill-upgradation", destination: "/services/technical-training", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // the hero video and photos rarely change: let browsers and the CDN keep them for a week (rename the file to bust sooner)
      { source: "/(video|photos)/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      // account, admin, payment and API responses must never be cached by browsers or proxies
      { source: "/(api|admin|learn|my-learning|login)/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
