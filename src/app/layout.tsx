import type { Metadata } from "next";
import localFont from "next/font/local";
import { DelayNotice } from "@/components/delay-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brand } from "@/config/site";
import "./globals.css";

const display = localFont({
  src: "../fonts/newsreader-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "200 800",
  fallback: ["sans-serif"],
});

const body = localFont({
  src: "../fonts/instrument-sans-latin.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "400 700",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.name} · Dentist-reviewed plan reviews`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  openGraph: {
    title: brand.name,
    description: brand.description,
    url: brand.url,
    siteName: brand.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#content"
          className="absolute left-4 top-4 z-50 -translate-y-24 rounded-md bg-card px-3 py-2 focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <DelayNotice />
      </body>
    </html>
  );
}
