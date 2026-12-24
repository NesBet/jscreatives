import { CATALOG } from "@/content/catalog";
import { portfolioItems } from "@/content/portfolio";
import { services } from "@/content/services";
import { site, socialGallery } from "@/content/site";

export interface SiteImageDefinition {
  key: string;
  label: string;
  group: string;
  defaultUrl: string;
  defaultAlt: string;
  imageOnly?: boolean;
}

export const siteImageDefinitions: SiteImageDefinition[] = [
  {
    key: "brand:logo",
    label: "Site logo",
    group: "Brand",
    defaultUrl: site.logo,
    defaultAlt: "JS CREATIVES logo",
    imageOnly: true,
  },
  {
    key: "home:hero-collage",
    label: "Homepage hero collage",
    group: "Homepage",
    defaultUrl: "/images/brand/hero-work-collage.jpg",
    defaultAlt:
      "A collection of branded merchandise, print and packaging produced by JS CREATIVES",
  },
  {
    key: "home:studio-image",
    label: "Homepage studio image",
    group: "Homepage",
    defaultUrl: "/images/brand/work-lumen-studio.jpg",
    defaultAlt: "Branded stationery and print collateral produced for Lumen Studio",
  },
  {
    key: "home:trust-avatar-1",
    label: "Homepage trust avatar 1",
    group: "Homepage",
    defaultUrl: "/images/brand/merch-cap.jpg",
    defaultAlt: "Branded cap",
  },
  {
    key: "home:trust-avatar-2",
    label: "Homepage trust avatar 2",
    group: "Homepage",
    defaultUrl: "/images/brand/merch-mug.jpg",
    defaultAlt: "Branded mug",
  },
  {
    key: "home:trust-avatar-3",
    label: "Homepage trust avatar 3",
    group: "Homepage",
    defaultUrl: "/images/brand/merch-notebook.jpg",
    defaultAlt: "Branded notebook",
  },
  {
    key: "products:hero",
    label: "Products page hero",
    group: "Products",
    defaultUrl: "/images/brand/merch-box.jpg",
    defaultAlt: "A branded corporate gift box produced by JS CREATIVES",
  },
  ...CATALOG.map((product) => ({
    key: `product:${product.slug}:image`,
    label: product.name,
    group: "Products",
    defaultUrl: product.image,
    defaultAlt: product.name,
  })),
  ...services.map((service) => ({
    key: `service:${service.slug}:image`,
    label: service.name,
    group: "Services",
    defaultUrl: service.image,
    defaultAlt: service.imageAlt,
  })),
  {
    key: "portfolio:hero",
    label: "Portfolio page hero",
    group: "Portfolio",
    defaultUrl: "/images/brand/work-asali-botanics.jpg",
    defaultAlt: "Label and packaging design produced for Asali Botanics",
  },
  ...portfolioItems.map((item) => ({
    key: `portfolio:${item.id}:image`,
    label: item.title,
    group: "Portfolio",
    defaultUrl: item.image,
    defaultAlt: `${item.title} — ${item.client}`,
  })),
  {
    key: "about:hero",
    label: "About page hero",
    group: "About",
    defaultUrl: "/images/brand/work-mara-co.jpg",
    defaultAlt: "Storefront branding and signage produced for Mara & Co.",
  },
  {
    key: "about:why-image",
    label: "About page feature image",
    group: "About",
    defaultUrl: "/images/brand/work-orbit-tech.jpg",
    defaultAlt: "Branded event merchandise produced for Orbit Tech",
  },
  {
    key: "how-it-works:hero",
    label: "How It Works page hero",
    group: "How It Works",
    defaultUrl: "/images/brand/work-lumen-studio.jpg",
    defaultAlt: "Design, print and stationery production for Lumen Studio",
  },
  {
    key: "how-it-works:faq-image",
    label: "How It Works FAQ image",
    group: "How It Works",
    defaultUrl: "/images/brand/merch-cards.jpg",
    defaultAlt: "Premium business cards produced by JS CREATIVES",
  },
  ...socialGallery.map((item, index) => ({
    key: `gallery:${index + 1}:image`,
    label: item.caption,
    group: "Social gallery",
    defaultUrl: item.image,
    defaultAlt: item.caption,
  })),
];

export const siteImageDefinitionMap = new Map(
  siteImageDefinitions.map((definition) => [definition.key, definition])
);
