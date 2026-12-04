import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/cn";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SubLease — Own your slot. Keep your account.",
  description:
    "Lease verified slots across Spotify, YouTube Premium, Apple One, Canva Pro, and Netflix with official invites, PIN-locked profiles, and fast replacements.",
  applicationName: "SubLease",
  keywords: [
    "SubLease",
    "subscription seat leasing",
    "Spotify slot",
    "YouTube Premium slot",
    "Apple One",
    "Canva Pro",
    "Netflix slot",
    "Paystack",
    "USDT",
    "USDC",
  ],
  openGraph: {
    title: "SubLease — Own your slot. Keep your account.",
    description:
      "Official invites and PIN-locked profiles across top subscriptions with 1, 3, or 6-month plans via Paystack or USDT/USDC.",
    type: "website",
    siteName: "SubLease",
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubLease — Own your slot. Keep your account.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SubLease — Own your slot. Keep your account.",
    description:
      "Official invites and PIN-locked profiles across top subscriptions with 1, 3, or 6-month plans via Paystack or USDT/USDC.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07140d",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        GeistSans.variable,
        GeistMono.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="min-h-dvh bg-[#f3f7f4] font-sans text-[#122118] antialiased">
        {children}
      </body>
    </html>
  );
}