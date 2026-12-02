import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SoundProvider } from "@/components/providers/SoundProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Consent } from "@/components/Consent";
import { JsonLd, organizationSchema, abs } from "@/components/seo";

// Archivo (SIL Open Font License), self-hosted and preloaded. Variable weight and width.
const archivo = localFont({
  src: [{ path: "../fonts/archivo-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url.replace(/\/?$/, "/")),
  title: { default: `${site.name} | Science, Maths & Psychology Classes in Panadura`, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: abs("/") },
  openGraph: { siteName: site.name, locale: "en_LK", type: "website", images: [{ url: abs("/og.png"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: `${BASE}/icon.svg`, apple: `${BASE}/apple-touch-icon.png` },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0c1a3a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK" className={`${GeistSans.variable} ${archivo.variable}`}>
      <body>
        <SoundProvider>
          <SmoothScroll />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <MobileActionBar />
          <Consent />
        </SoundProvider>
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
