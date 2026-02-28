import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ateebakram.vercel.app"),
  title: "Muhammad Ateeb Akram — Full-Stack Web Developer",
  description:
    "Muhammad Ateeb Akram is a professional Full-Stack Web Developer with 3+ years of experience building scalable, stunning web applications. BSCS NFC IET.",
  keywords: [
    "Muhammad Ateeb Akram",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer Pakistan",
    "Freelance Developer",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Ateeb Akram", url: "https://ateebakram.dev" }],
  creator: "Muhammad Ateeb Akram",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Muhammad Ateeb Akram — Full-Stack Web Developer",
    description:
      "Professional Full-Stack Web Developer with 3+ years of experience. Specialising in Next.js, React, Node.js, and modern web technologies.",
    siteName: "Ateeb Akram Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ateeb Akram — Full-Stack Web Developer",
    description: "Professional Full-Stack Web Developer with 3+ years of experience.",
    creator: "@ateebakram",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "tQpRfpvMcqUILGsIpVEzoOVtt2TL3eREMFVV-NWjnjw",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
