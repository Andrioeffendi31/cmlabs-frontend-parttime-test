import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";

import { GlobalCta } from "@/components/layout/global-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppProviders } from "@/components/providers/app-providers";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "MealApp",
    template: "%s | MealApp",
  },
  description: "Explore ingredients and discover meals from around the world.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MealApp",
    title: "MealApp",
    description: "Explore ingredients and discover meals from around the world.",
    url: "/",
    images: [
      {
        url: "/photos/pexels-shvetsa-12673629.jpg",
        width: 1200,
        height: 630,
        alt: "MealApp food gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MealApp",
    description: "Explore ingredients and discover meals from around the world.",
    images: ["/photos/pexels-shvetsa-12673629.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSerifDisplay.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground">
        <AppProviders>
          <div className="flex min-h-screen w-full flex-col bg-background">
            <SiteHeader />
            <main className="flex-1 px-4 pb-16 pt-5 sm:px-6 sm:pt-7 lg:px-10 lg:pt-8">
              <div className="mx-auto w-full max-w-7xl">{children}</div>
            </main>
            <div className="px-4 sm:px-6 lg:px-10">
              <div className="mx-auto w-full max-w-7xl">
                <GlobalCta />
              </div>
            </div>
            <SiteFooter />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
