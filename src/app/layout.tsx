import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { GoogleAds } from "@/components/GoogleAds";
import { GOOGLE_ADS_ID } from "@/lib/analytics";
import { LIMA_CONFIG } from "@/data/content";
import { SITE_URL } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Lima Innovations | Windows, doors, siding and decks in Loveland, CO",
  description:
    "Loveland-based exterior contractor installing windows, doors, siding and decks across Northern Colorado. Free on-site estimates.",
  keywords: [
    "window installation Loveland CO",
    "door replacement Northern Colorado",
    "siding contractor Loveland",
    "deck builder Northern Colorado",
    "Lima Innovations",
  ],
  icons: {
    icon: "/assets/images/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F302B",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: LIMA_CONFIG.company.legalName,
  url: SITE_URL,
  telephone: "+1-970-775-1830",
  email: LIMA_CONFIG.company.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Loveland",
    addressRegion: "CO",
    addressCountry: "US",
  },
  areaServed: LIMA_CONFIG.serviceAreas.map((a) => ({
    "@type": "City",
    name: `${a.city}, ${a.state}`,
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so scroll-reveal can hide content without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Google tag (gtag.js), in the static HTML of every page so Google Ads can detect it. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}');`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
        <ScrollReveal />
        <SmoothScroll />
        <GoogleAds />
      </body>
    </html>
  );
}
