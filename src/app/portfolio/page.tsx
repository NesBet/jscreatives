import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { SiteButton } from "@/components/ui/site-button";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";
import { BrandingJourneys } from "@/components/portfolio/branding-journeys";
import { portfolioItems } from "@/content/portfolio";
import { getSiteImageMap, resolveSiteImage } from "@/lib/site-images";
import { getPublishedCaseStudies } from "@/lib/case-studies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Portfolio",
  description:
    "See selected corporate branding, apparel, merchandise, promotional printing, event branding, signage, customized gifts and packaging projects produced by JS CREATIVES in Nairobi, Kenya.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const images = await getSiteImageMap();
  const hero = resolveSiteImage(images, "portfolio:hero");
  const items = portfolioItems.map((item) => ({
    ...item,
    media: resolveSiteImage(images, `portfolio:${item.id}:image`),
  }));
  const stories = await getPublishedCaseStudies({ limit: 6 });

  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title={
          <>
            Our Work. Our Craft.
            <br />
            Your <span className="text-gold-deep">Inspiration.</span>
          </>
        }
        description={
          <p>
            Explore a selection of our creative, printing and branding projects.
            Each project represents our commitment to quality execution, thoughtful
            design and solutions that bring brands to life.
          </p>
        }
        media={hero}
      >
        <SiteButton href="/quote" variant="ink">
          Request a Quotation
        </SiteButton>
        <SiteButton href="/services" variant="outline">
          Explore Our Services
        </SiteButton>
      </PageHero>

      <PortfolioBrowser items={items} />

      <BrandingJourneys stories={stories} />

      <section className="border-t border-line bg-paper-deep py-16 lg:py-20">
        <div className="container-wide flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">Contact Us</p>
            <h2 className="display-subtitle mt-5 max-w-2xl text-ink">
              Let&apos;s Build a Brand Presence
              <br />
              That <span className="text-gold-deep">Commands Attention.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SiteButton href="/quote" variant="ink" size="lg">
              Request a Quotation
            </SiteButton>
            <SiteButton href="/contact" variant="outline" size="lg">
              Talk to Our Team
            </SiteButton>
          </div>
        </div>
      </section>
    </>
  );
}
