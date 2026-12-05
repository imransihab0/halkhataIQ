import type { Metadata, Viewport } from "next";
import { Inter, Hind_Siliguri, JetBrains_Mono, Atma } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { RevealProvider } from "@/components/site/reveal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* Bengali UI face - Hind Siliguri keeps conjuncts legible at small sizes,
   which matters because the merchant app is Bangla-first. */
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bn",
  display: "swap",
});

/* Stands in for handwriting on the simulated ledger page. Atma is a rounded,
   informal Bengali face - close enough to a shopkeeper's hand to read as
   "scanned paper" without pretending to be a real photograph. */
const hand = Atma({
  subsets: ["bengali", "latin"],
  weight: ["400", "500"],
  variable: "--font-hand",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const title = "HalkhataIQ — Credit scoring for Bangladesh's informal micro-merchants";
const description =
  "HalkhataIQ turns handwritten Halkhata ledgers and bKash/Nagad statements into a bank-ready credit profile, so MFIs can underwrite mudi dokan owners in seconds instead of weeks. UN SDG target 8.10.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · HalkhataIQ",
  },
  description,
  applicationName: "HalkhataIQ",
  keywords: [
    "credit scoring",
    "Bangladesh",
    "microfinance",
    "financial inclusion",
    "Halkhata",
    "bKash",
    "Nagad",
    "alternative data",
    "SDG 8.10",
    "Aethermind 2026",
  ],
  authors: [{ name: "Team DIU_Legacy1831" }],
  openGraph: {
    title,
    description,
    siteName: "HalkhataIQ",
    locale: "en_BD",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070b09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${hind.variable} ${hand.variable} ${mono.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-base"
        >
          Skip to content
        </a>
        <RevealProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </RevealProvider>
      </body>
    </html>
  );
}
