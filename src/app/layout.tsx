import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nuffield Health: A Decade of Performance | Independent Analytical Report",
  description: "Financial, Operational & Market Review, 2016–2026. Prepared for a Chief Commercial Officer–level audience.",
  icons: {
    icon: "/nuffield-logo.png",
  },
  openGraph: {
    title: "Nuffield Health: A Decade of Performance",
    description: "Independent Analytical Report — Financial, Operational & Market Review, 2016–2026",
    type: "article",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}