import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Crown Barbers - Crafted Cuts. Timeless Confidence.",
  description: "Crown Barbers is an editorial dark barbershop where grooming becomes a ritual. Experience professional styling, haircuts, beard trimming, and premium packages in an upscale, personal atmosphere.",
  keywords: "barbershop, haircut, beard trim, premium grooming, crown barbers, jakarta barbershop, editorial barbershop",
  openGraph: {
    title: "Crown Barbers - Crafted Cuts. Timeless Confidence.",
    description: "Modern grooming with a personal touch. Book your haircut, beard trim, or premium wash package at Crown Barbers.",
    url: "https://crownbarbers.com",
    siteName: "Crown Barbers",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-espresso text-cream selection:bg-rose-dusty selection:text-espresso`}>
        {children}
      </body>
    </html>
  );
}
