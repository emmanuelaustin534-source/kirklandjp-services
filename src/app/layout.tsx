import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { CursorLabel } from "@/components/layout/CursorLabel";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { localBusinessJsonLd } from "@/lib/seo";
import "./globals.css";

// Fonts are stored in src/fonts (SIL Open Font License), so builds never need internet access.
const cormorant = localFont({
  src: [
    {
      path: "../fonts/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = `${site.name} | Luxury Chauffeur and Airport Transfers in California`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    title: defaultTitle,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
  colorScheme: "dark",
};

// Runs before first paint: skips the preloader if it was already shown in this browser session.
const preloaderScript = `try{if(sessionStorage.getItem("kjp-preloaded")==="1"){document.documentElement.setAttribute("data-preloaded","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroll>
          <ToastProvider>
            <Preloader />
            <ScrollProgress />
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <StickyMobileBar />
            <BackToTop />
            <CursorLabel />
          </ToastProvider>
        </SmoothScroll>
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
