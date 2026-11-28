import websiteData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";
import { Hero } from "@/components/Hero";
import { AboutSection2 as AboutSection } from "@/components/AboutSection";
import { SolutionsSection2 as SolutionsSection } from "@/components/SolutionsSection";
import { CatalogCarousel2 as CatalogCarousel } from "@/components/CatalogCarousel";
import { IndustriesSection } from "@/components/IndustriesSection";
import { TestimonialsSection2 as TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection2 as ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const data = websiteData as WebsiteData;
  const sections = data.categories.Packaging.sections;

  return (
    <main className="w-full overflow-x-hidden">
      <Hero data={sections.HeroSection.variants.PackagingHero1} />
      <AboutSection data={sections.About.variants.PackagingAbout1} />
      <SolutionsSection
        data={sections.SolutionsSection.variants.PackagingSolutions1}
      />
      <CatalogCarousel
        data={sections.CatalogCarousel.variants.PackagingCatalog1}
      />
      <IndustriesSection
        data={sections.IndustriesSection.variants.PackagingIndustries1}
      />
      <TestimonialsSection
        data={sections.TestimonialsPage.variants.PackagingTestimonialsPage1}
      />
      <ContactSection data={sections.ContactPage.variants.PackagingContact1} />
    </main>
  );
}