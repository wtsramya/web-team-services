import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "WEB TEAM SERVICES | Software, Website, App Development & AI Ads in Ongole",
  description:
    "WEB TEAM SERVICES is a technology and digital solutions company in Ongole, Andhra Pradesh, India specializing in Software Development, Mobile App Development, Website Development, Digital Marketing, SEO, and AI Cinematic Ads.",
  keywords: [
    "WEB TEAM SERVICES",
    "Software Development Ongole",
    "Website Development Ongole",
    "Mobile App Development Ongole",
    "Digital Marketing Ongole",
    "SEO Services Ongole",
    "AI Cinematic Ads India",
    "IT Company Ongole Andhra Pradesh",
  ],
  openGraph: {
    title:
      "WEB TEAM SERVICES | Transforming Ideas Into Powerful Digital Experiences",
    description:
      "Innovative software, stunning websites, mobile applications, SEO, digital marketing, and AI cinematic ads from Ongole, Andhra Pradesh, India.",
    type: "website",
    locale: "en_IN",
    siteName: "WEB TEAM SERVICES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased selection:bg-cyan-400/30 selection:text-white">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
