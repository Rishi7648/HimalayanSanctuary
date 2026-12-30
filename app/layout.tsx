import "./globals.css";
import type { ReactNode } from "react";
import { Inter, Fraunces } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getNavData, getSettings } from "@/lib/queries";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Himalayan Sanctuary Adventure | Trekking in Nepal, Tibet & Bhutan",
    template: "%s | Himalayan Sanctuary Adventure",
  },
  description:
    "Small-group trekking, climbing and cultural journeys in Nepal, Tibet and Bhutan, led by experienced local guides.",
  openGraph: {
    siteName: "Himalayan Sanctuary Adventure",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [nav, settings] = await Promise.all([getNavData(), getSettings()]);

  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar nav={nav} settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
