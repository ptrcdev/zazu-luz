import type { Metadata } from "next";
import { Caveat_Brush, DM_Sans, Geist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import { cn } from "@/lib/utils";

const caveat = Caveat_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
  display: "swap",
});

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "ZaZu Beach Club · Praia da Luz",
    template: "%s · ZaZu Beach Club",
  },
  description:
    "Right on Praia da Luz — Mediterranean food, Asian soul, rooftop cocktails, ocean views.",
  keywords: [
    "ZaZu Beach Club", "Praia da Luz", "Algarve", "beach club",
    "restaurant Luz", "rooftop bar", "sunset cocktails",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ZaZu Beach Club",
    title: "ZaZu Beach Club · Praia da Luz",
    description: "Mediterranean food, Asian soul, rooftop cocktails, ocean views.",
    url: "https://www.zazubeachcafe.com",
  },
  twitter: { card: "summary_large_image", title: "ZaZu Beach Club · Praia da Luz", description: "Mediterranean food, Asian soul, rooftop cocktails, ocean views." },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(caveat.variable, "font-sans", geist.variable)}>
      <head>
        <link rel="icon" type="image/x-icon" href="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1586987980523-E52WHRPAAG1973SPGU78/favicon.ico?format=100w" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org", "@type": "Restaurant",
            name: "ZaZu Beach Club", url: "https://www.zazubeachcafe.com",
            telephone: "+351282013499",
            address: { "@type": "PostalAddress", streetAddress: "Av. dos Pescadores 130", addressLocality: "Luz", addressRegion: "Faro", postalCode: "8600-130", addressCountry: "PT" },
            servesCuisine: ["Mediterranean", "Asian", "International"], priceRange: "$$",
          }),
        }} />
      </head>
      <body className="font-sans text-text antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
