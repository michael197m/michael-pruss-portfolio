import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Michael Pruss — Senior Software Engineer",
  description:
    "Michael Pruss is a senior software engineer specializing in backend engineering, distributed systems, cloud-native platforms, reliability, and technical leadership.",
  keywords: [
    "Michael Pruss",
    "Senior Software Engineer",
    "Backend Engineering",
    "Distributed Systems",
    "Go",
    "Cloud Native",
    "Technical Leadership",
  ],
  authors: [{ name: "Michael Pruss" }],
  creator: "Michael Pruss",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    title: "Michael Pruss — Systems built to stay composed",
    description: "Backend engineering, distributed systems, reliability, and technical leadership.",
    siteName: "Michael Pruss",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Pruss — Senior Software Engineer",
    description: "Backend engineering, distributed systems, reliability, and technical leadership.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
