import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/meta-pixel";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bhuvaneswari Tours and Travels | Car + Driver for Bangalore & Tamil Nadu",
  description:
    "Book reliable airport rides, local city travel, family trips, outstation journeys, and multi-day car + driver service in Bangalore and across Tamil Nadu.",
  keywords: [
    "Bangalore car with driver",
    "airport pickup Bangalore",
    "outstation cab Bangalore",
    "family travel Bangalore",
    "Tamil Nadu cab service",
  ],
  openGraph: {
    title: "Bhuvaneswari Tours and Travels",
    description:
      "One service for every journey — airport, local, family, outstation, and multi-day travel.",
    url: siteUrl,
    siteName: "Bhuvaneswari Tours and Travels",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[radial-gradient(circle_at_top,#d7f2ef_0%,#f5fbff_32%,#f8fafc_100%)] text-slate-950">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
