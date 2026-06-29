import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Full Stack Developer",
    template: "%s | Portfolio",
  },
  description:
    "Full Stack Developer & Software Engineer. Building beautiful, scalable applications with cutting-edge technology.",
  keywords: ["developer", "portfolio", "full stack", "react", "nextjs", "typescript", "3d"],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Portfolio | Full Stack Developer",
    description: "Full Stack Developer. Building beautiful, scalable applications.",
    siteName: "Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Full Stack Developer",
    description: "Full Stack Developer & Software Engineer.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#030712" />
      </head>
      <body className="antialiased bg-[#030712] text-[#e2e8f0] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
