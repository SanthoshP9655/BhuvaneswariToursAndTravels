import type { Metadata, Viewport } from "next";
import { Archivo_Black, Noto_Sans } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/meta-pixel";

const displayFont = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bhuvaneswari Tours & Travels | Bangalore & Hosur Car with Driver",
    template: "%s | Bhuvaneswari Tours & Travels",
  },
  description:
    "Check car and driver availability for Bangalore, Hosur, KIA airport transfers, local bookings, family travel, and outstation trips on WhatsApp.",
  keywords: [
    "Hosur cab service",
    "Bangalore to Hosur cab",
    "Hosur to Bangalore airport taxi",
    "Bangalore airport pickup",
    "car with driver Bangalore",
    "outstation cab Hosur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bangalore ↔ Hosur rides, planned before you leave",
    description:
      "Airport, local, and outstation car + driver enquiries with fare and availability checked on WhatsApp.",
    url: siteUrl,
    siteName: "Bhuvaneswari Tours & Travels",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/private-driver.png",
        width: 1254,
        height: 1254,
        alt: "Bhuvaneswari Tours and Travels car with driver service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bangalore ↔ Hosur car + driver service",
    description: "Check trip fare and availability on WhatsApp.",
    images: ["/images/private-driver.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073746",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
