import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { SiteButton } from "@/components/ui/site-button";
import { Reveal } from "@/components/ui/reveal";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { CATALOG } from "@/content/catalog";
import {
  getProductMediaMap,
  resolveProductMedia,
} from "@/lib/product-media";
import { getSiteImageMap, resolveSiteImage } from "@/lib/site-images";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore branded apparel, office and corporate stationery, promotional merchandise, marketing and display materials, corporate and personalized gifts, and packaging and print products from JS CREATIVES in Kenya.",
  alternates: { canonical: "/products" },
};

const orderingSteps = [
  {
    number: "01",
    title: "Choose a product",
    description: "Start with a category or send us a reference of what you have in mind.",
  },
  {
    number: "02",
    title: "Share your artwork",
    description: "Send a logo, design file or rough idea. We will advise on the best production route.",
  },
  {
    number: "03",
    title: "Approve and receive",
    description: "We confirm the mockup, quantity and quotation before production begins.",
  },
];

export default async function ProductsPage() {
  const [images, productMedia] = await Promise.all([
    getSiteImageMap(),
    getProductMediaMap(CATALOG.map((product) => product.slug)),
  ]);
  const hero = resolveSiteImage(images, "products:hero");
  const products = CATALOG.map((product) => {
    const siteMedia = resolveSiteImage(
      images,
      `product:${product.slug}:image`
    );
    return {
      ...product,
      media: resolveProductMedia(siteMedia, productMedia.get(product.slug)),
    };
  });

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title={
          <>
            Products That Represent
            <br />
            Your <span className="text-gold-deep">Brand.</span>
          </>
        }
        description={
          <p>
            Quality Products. Exceptional Brand Experiences. Explore our extensive
            range of customizable products, carefully selected to support corporate
            identity, marketing, promotions, gifting and everyday business
            operations.
          </p>
        }
        media={hero}
      >
        <SiteButton href="/quote" variant="ink">
          Request a Quotation
        </SiteButton>
        <SiteButton href="/contact" variant="outline">
          Talk to Our Team
        </SiteButton>
      </PageHero>

      <CatalogBrowser products={products} />

      <section className="border-y border-line bg-paper-deep py-14 lg:py-16">
        <div className="container-wide">
          <Reveal>
            <p className="max-w-4xl font-display text-[clamp(1.55rem,3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.04em] text-ink">
              Every product is an opportunity to communicate your brand with{" "}
              <span className="text-gold-deep">consistency and distinction.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-wide">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="eyebrow">Ordering</p>
                <h2 className="display-subtitle mt-5 text-ink">
                  Simple from the
                  <br />
                  first <span className="text-gold-deep">enquiry.</span>
                </h2>
                <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-stone">
                  We prepare a quotation for every product based on your quantity,
                  artwork and finishing. No checkout, no guesswork, just a clear
                  production plan.
                </p>
              </div>
              <div className="lg:col-span-8">
                <div className="grid gap-8 sm:grid-cols-3">
                  {orderingSteps.map((step) => (
                    <div key={step.number} className="border-t border-line pt-4">
                      <span className="text-[10px] font-semibold tracking-[0.16em] text-gold-deep">
                        {step.number}
                      </span>
                      <h3 className="mt-3 font-display text-[17px] font-medium tracking-[-0.02em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[12px] leading-relaxed text-stone">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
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
