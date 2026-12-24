import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Eye } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SiteMedia } from "@/components/site/site-media";
import { SiteButton } from "@/components/ui/site-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { coreValues, site, whyChoose } from "@/content/site";
import { getSiteImageMap, resolveSiteImage } from "@/lib/site-images";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet JS CREATIVES, a Nairobi creative design, printing and branding company helping businesses, institutions and individuals communicate their identity with distinction.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const images = await getSiteImageMap();
  const hero = resolveSiteImage(images, "about:hero");
  const whyImage = resolveSiteImage(images, "about:why-image");

  return (
    <>
      <PageHero
        eyebrow="About JS CREATIVES"
        title={
          <>
            Beyond Printing.
            <br />
            Building Brands That <span className="text-gold-deep">Stand Out.</span>
          </>
        }
        description={
          <>
            <p>
              JS CREATIVES is a creative design, printing and branding solutions
              company based in Nairobi, Kenya. We partner with businesses,
              corporate organizations, institutions, entrepreneurs and individuals
              to deliver high-quality visual communication and customized brand
              solutions.
            </p>
            <p className="mt-4">
              Our work sits where design meets production: identity, print,
              merchandise, packaging and the branded environments customers
              experience.
            </p>
          </>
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

      <section className="paper-grain relative py-20 lg:py-28">
        <div className="container-wide relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 className="display-title mt-6 text-ink">
              Rooted in craft.
              <br />
              Built for <span className="text-gold-deep">impact.</span>
            </h2>
            <div className="mt-8 border-l border-gold/50 pl-5">
              <p className="font-display text-lg font-normal italic leading-snug text-ink-soft">
                &ldquo;{site.promise}&rdquo;
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone">
                The JS CREATIVES promise
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="space-y-5 text-[15px] leading-[1.85] text-stone">
              <p>
                JS CREATIVES was built around a simple observation: a brand is
                experienced through the things people touch. The shirt a team wears,
                the card a client keeps, the packaging a customer opens, the sign
                above a door. These are not small details. They are the brand.
              </p>
              <p>
                We believe that every brand has a story worth telling and that how
                it is presented matters. Our approach combines creativity,
                technical expertise and attention to detail to transform concepts
                into professional brand assets that communicate value, build
                recognition and inspire confidence.
              </p>
              <p>
                From corporate stationery and promotional materials to branded
                apparel, large-format printing, signage, packaging and customized
                merchandise, we provide integrated solutions tailored to diverse
                branding and communication needs. Instead of passing your project
                between a designer, a printer and a supplier, you work with one
                studio that understands the whole picture and stays accountable
                from proof to delivery.
              </p>
              <p>
                Our clients include SMEs, corporates, NGOs, institutions,
                entrepreneurs and individuals across Kenya and East Africa. Our
                commitment is simple: to deliver exceptional quality, dependable
                service and creative solutions that help every brand make a
                meaningful impression.
              </p>
            </div>

            <div className="mt-9 grid gap-5 border-t border-line pt-7 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-deep">
                  Based in
                </p>
                <p className="mt-2 text-sm text-ink">
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold-deep"
                  >
                    {site.location}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-deep">
                  Working with
                </p>
                <p className="mt-2 text-sm text-ink">SMEs, corporates, NGOs &amp; institutions</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-deep">
                  Serving
                </p>
                <p className="mt-2 text-sm text-ink">Kenya &amp; East Africa</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep py-20 lg:py-28">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="What drives us"
              title={
                <>
                  A clear mission.
                  <br />
                  A bigger <span className="text-gold-deep">vision.</span>
                </>
              }
              description="We are guided by a clear mission and a bigger vision for how brands show up across Kenya and beyond."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col border border-line bg-paper-light p-7 sm:p-9">
                <span className="flex h-11 w-11 items-center justify-center border border-line text-gold-deep">
                  <Compass className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 font-display text-[26px] font-medium tracking-[-0.035em] text-ink">
                  Our mission
                </h3>
                <p className="mt-4 max-w-xl text-[14px] leading-[1.85] text-stone">
                  {site.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col border border-line bg-paper-light p-7 sm:p-9">
                <span className="flex h-11 w-11 items-center justify-center border border-line text-gold-deep">
                  <Eye className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 font-display text-[26px] font-medium tracking-[-0.035em] text-ink">
                  Our vision
                </h3>
                <p className="mt-4 max-w-xl text-[14px] leading-[1.85] text-stone">
                  {site.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Core values"
              title={
                <>
                  The standards behind
                  <br />
                  every <span className="text-gold-deep">piece.</span>
                </>
              }
              description="Six values that guide how we design, quote, produce and communicate."
            />
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, index) => (
              <Reveal key={value.title} delay={(index % 3) * 70}>
                <div className="flex gap-5 border-t border-line pt-5">
                  <span className="font-display text-[12px] font-medium tracking-[0.05em] text-gold-deep">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-medium tracking-[-0.025em] text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-stone">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep py-20 lg:py-28">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
              <SiteMedia
                media={whyImage}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Why Choose JS CREATIVES</p>
              <h2 className="display-title mt-6 max-w-2xl text-ink">
                Excellence in
                <br />
                Every <span className="text-gold-deep">Detail.</span>
              </h2>
            </Reveal>

            <div className="mt-9 divide-y divide-line border-t border-line">
              {whyChoose.map((item, index) => (
                <Reveal key={item.title} delay={index * 40}>
                  <div className="grid grid-cols-[auto_1fr] gap-5 py-5">
                    <span className="font-display text-[12px] font-medium tracking-[0.05em] text-gold-deep">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-medium tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-stone">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Link
              href="/how-it-works"
              className="link-line mt-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
            >
              How It Works
              <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>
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
