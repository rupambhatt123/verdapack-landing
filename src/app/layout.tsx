import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import Navbar from "@/components/Navbar";
import { Footer2 } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const typedData = websiteData as WebsiteData;

export const metadata: Metadata = {
  title: `${typedData.common.siteName} | Eco Paper & Sustainable Packaging Solutions`,
  description:
    typedData.categories.Packaging.sections.HeroSection.variants.PackagingHero1
      .description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const packaging = typedData.categories.Packaging;
  const headerData = packaging.sections.Header.variants.PackagingHeader1;
  const footerData = packaging.sections.Footer.variants.PackagingFooter1;

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.className} antialiased bg-[#F9F7F4] text-stone-900 flex flex-col min-h-screen`}
      >
        <Navbar data={headerData} />
        <div className="flex-1 bg-[#F9F7F4]">{children}</div>
        <Footer2 data={footerData} siteName={typedData.common.siteName} />
      </body>
    </html>
  );
}