export interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  pinterest: string;
}

export interface NavLinkItem {
  title: string;
  path: string;
}

export interface CtaButtonConfig {
  text: string;
  path: string;
}

export interface HeaderVariantData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaButton: CtaButtonConfig;
}

export interface HeroVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  mainImage: string;
  mainImageAlt: string;
}

export interface AboutFeatureItem {
  icon: string;
  label: string;
}

export interface AboutStatItem {
  to: number;
  suffix: string;
  label: string;
}

export interface AboutVariantData {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  features: AboutFeatureItem[];
  stats: AboutStatItem[];
}

export interface ServiceVariantItem {
  id: string;
  title: string;
  detail: string;
  icon: string;
  image: string;
}

export interface SolutionsVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: ServiceVariantItem[];
}

export interface CatalogVariantItem {
  id: string;
  name: string;
  detail: string;
  imageUrl: string;
}

export interface CatalogVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: CatalogVariantItem[];
}

export interface IndustryVariantItem {
  id: string;
  name: string;
  image: string;
}

export interface IndustriesVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  items: IndustryVariantItem[];
}

export interface TestimonialVariantItem {
  id: number;
  rating: number;
  quote: string;
  name: string;
  location: string;
}

export interface TestimonialsVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  items: TestimonialVariantItem[];
}

export interface ContactInfoRow {
  type: "phone" | "email" | "address";
  title: string;
  value: string;
  href?: string;
}

export interface ContactFormConfig {
  titleMain: string;
  titleHighlight: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  companyPlaceholder: string;
  messagePlaceholder: string;
  submitButtonText: string;
  thankYouTitle: string;
  thankYouDescriptionPrefix: string;
  thankYouDescriptionSuffix: string;
  sendAnotherButtonText: string;
}

export interface ContactVariantData {
  badge: string;
  titleMain: string;
  titleHighlight: string;
  description: string;
  info: ContactInfoRow[];
  form: ContactFormConfig;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumnGroup {
  title: string;
  links: FooterLinkItem[];
}

export interface FooterVariantData {
  logo: string;
  logoAlt: string;
  about: string;
  address: string;
  phone: string;
  email: string;
  columns: FooterColumnGroup[];
  backToTopText: string;
  copyright: string;
}

export interface PackagingCategoryData {
  templateComponents: {
    "template-1": {
      shared: {
        Header: string;
        Footer: string;
      };
      pages: {
        home: {
          components: Array<{
            key: string;
            component: string;
          }>;
        };
      };
    };
  };
  sections: {
    Header: {
      variants: {
        PackagingHeader1: HeaderVariantData;
      };
    };
    HeroSection: {
      variants: {
        PackagingHero1: HeroVariantData;
      };
    };
    About: {
      variants: {
        PackagingAbout1: AboutVariantData;
      };
    };
    SolutionsSection: {
      variants: {
        PackagingSolutions1: SolutionsVariantData;
      };
    };
    CatalogCarousel: {
      variants: {
        PackagingCatalog1: CatalogVariantData;
      };
    };
    IndustriesSection: {
      variants: {
        PackagingIndustries1: IndustriesVariantData;
      };
    };
    TestimonialsPage: {
      variants: {
        PackagingTestimonialsPage1: TestimonialsVariantData;
      };
    };
    ContactPage: {
      variants: {
        PackagingContact1: ContactVariantData;
      };
    };
    Footer: {
      variants: {
        PackagingFooter1: FooterVariantData;
      };
    };
  };
}

export interface WebsiteData {
  common: {
    siteName: string;
    brandName: string;
    socialLinks: SocialLinks;
  };
  categories: {
    Packaging: PackagingCategoryData;
  };
}