import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SITE } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Premium Interior Design Studio`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "interior design",
    "interior design Dhaka",
    "interior design Sylhet",
    "interior architecture",
    "residential design",
    "commercial interiors",
    "custom furniture",
    "turnkey interior solution Bangladesh",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Premium Interior Design Studio`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: "/images/living-beige.jpg", width: 2000, height: 1049, alt: SITE.tagline }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Premium Interior Design Studio`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1b1b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream font-sans text-body text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-moss focus:px-6 focus:py-3 focus:text-nav focus:uppercase focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <noscript>
          <style>{`.reveal,.img-reveal{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
