import type { Metadata, Viewport } from "next";
import { Sora, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Intro from "@/components/fx/Intro";
import ScrollProgress from "@/components/fx/ScrollProgress";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/ui/CookieBanner";
import Ambient from "@/components/fx/Ambient";
import Cursor from "@/components/fx/Cursor";
import Magnetic from "@/components/fx/Magnetic";
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/brand";

const display = Sora({ variable: "--f-display", subsets: ["latin"] });
const body = DM_Sans({ variable: "--f-body", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--f-mono", subsets: ["latin"], weight: ["400", "500"] });

const TITLE = `${BRAND.name}: ${BRAND.tagline}`;
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${BRAND.name}` },
  description: "IT consulting, infrastructure and cloud solutions, remote support, SAP services and technical training. Plus hands-on online courses.",
  openGraph: { type: "website", siteName: BRAND.name, title: TITLE, description: BRAND.promise },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org", "@type": "Organization", name: BRAND.name, legalName: BRAND.legalName, url: SITE_URL,
  logo: `${SITE_URL}/brand/mark.svg`, email: BRAND.email, slogan: BRAND.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('dy-intro')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('skip-intro')}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        <Ambient />
        <ScrollProgress />
        <SmoothScroll />
        <Cursor />
        <Magnetic />
        <Intro />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
