export interface Service {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  offerings: string[];
  outcomes: { title: string; description: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    slug: "printing-services",
    name: "Professional Printing Solutions",
    shortName: "Professional Printing Solutions",
    description:
      "Comprehensive printing services for businesses and individuals, including business cards, flyers, brochures, posters, company profiles, calendars, letterheads and other corporate communication materials.",
    intro:
      "From a single set of business cards to a full corporate print rollout, we produce printed communication with clarity, consistency and dependable finishing. Our team reviews every file before production and advises on the right stock, print method and finish for how the piece will be used.",
    image: "/images/brand/work-lumen-studio.jpg",
    imageAlt:
      "Printed stationery and corporate print collateral produced by JS CREATIVES",
    offerings: [
      "Business cards",
      "Flyers",
      "Brochures",
      "Posters",
      "Company profiles",
      "Calendars",
      "Letterheads",
      "Corporate communication materials",
      "Invitations",
      "Notebooks and diaries",
      "Stickers and labels",
      "Banners",
    ],
    outcomes: [
      {
        title: "Print-ready precision",
        description:
          "Files are checked and proofs are shared before printing so the final piece matches your brand.",
      },
      {
        title: "The right stock and finish",
        description:
          "Matte, gloss, soft touch, spot UV or foil, we recommend a finish that fits the piece and your budget.",
      },
      {
        title: "Reliable turnaround",
        description:
          "Clear production timelines from approval, with collection or delivery confirmed in your quotation.",
      },
    ],
    seoTitle: "Professional Printing Solutions in Kenya",
    seoDescription:
      "Professional printing solutions in Kenya for business cards, flyers, brochures, posters, company profiles, calendars, letterheads and corporate communication materials.",
  },
  {
    slug: "corporate-branding",
    name: "Corporate & Institutional Branding",
    shortName: "Corporate & Institutional Branding",
    description:
      "We develop cohesive branding solutions that enhance professional environments and strengthen brand visibility through office branding, signage, wall graphics, staff uniforms and branded workspaces.",
    intro:
      "A strong brand is consistent wherever people meet it. We help businesses and institutions establish a professional, recognisable identity across the office, the team, the vehicle and the customer touchpoints that matter.",
    image: "/images/brand/work-mara-co.jpg",
    imageAlt:
      "Storefront, office and institutional branding produced by JS CREATIVES",
    offerings: [
      "Office branding",
      "Corporate signage",
      "Wall graphics",
      "Staff uniforms",
      "Branded workspaces",
      "Reception signage",
      "Window graphics",
      "Vehicle branding",
      "Wayfinding signage",
      "Branded stationery",
    ],
    outcomes: [
      {
        title: "One consistent identity",
        description:
          "Your logo, colours and tone are applied consistently across every branded surface.",
      },
      {
        title: "Spaces that work",
        description:
          "Signage and graphics are planned for visibility, durability and the way people move through your space.",
      },
      {
        title: "Teams that represent you",
        description:
          "Uniforms and branded environments are produced in materials suited to daily use and long-term visibility.",
      },
    ],
    seoTitle: "Corporate & Institutional Branding in Kenya",
    seoDescription:
      "Corporate and institutional branding in Kenya: office branding, signage, wall graphics, staff uniforms, branded workspaces and vehicle branding.",
  },
  {
    slug: "customized-merchandise",
    name: "Customized Merchandise",
    shortName: "Customized Merchandise",
    description:
      "Purposefully branded merchandise designed to promote your business, celebrate milestones and create memorable customer experiences. We customize apparel, mugs, caps, bags, notebooks, hoodies and corporate gifts.",
    intro:
      "Merchandise is one of the most tangible ways to keep your brand close to people. We help you choose products that suit your audience, then apply your branding with a finish that lasts beyond the first wash or the first week.",
    image: "/images/brand/hero-work-collage.jpg",
    imageAlt:
      "Customized branded merchandise including apparel, bags, drinkware and stationery",
    offerings: [
      "Branded T-shirts",
      "Polo shirts",
      "Hoodies",
      "Caps",
      "Mugs",
      "Bags",
      "Notebooks",
      "Corporate gifts",
      "Corporate shirts",
      "Overalls and dustcoats",
      "Aprons",
      "Reflective wear",
      "Drinkware",
      "Lanyards",
    ],
    outcomes: [
      {
        title: "Material guidance",
        description:
          "We help you match the product to the use case, whether it is a premium client gift or a high-volume event giveaway.",
      },
      {
        title: "Durable branding",
        description:
          "Screen print, DTF, embroidery, sublimation and UV print are selected for the product and the finish you want.",
      },
      {
        title: "Quantity flexibility",
        description:
          "From a single customized item to a large corporate rollout, we quote the right production route for your volume.",
      },
    ],
    seoTitle: "Customized Merchandise in Kenya",
    seoDescription:
      "Customized merchandise in Kenya: branded T-shirts, polo shirts, hoodies, caps, bags, mugs, notebooks, drinkware and corporate gifts.",
  },
  {
    slug: "graphic-design",
    name: "Creative & Graphic Design",
    shortName: "Creative & Graphic Design",
    description:
      "Strategic visual design services covering logo development, brand identity, marketing creatives, advertising materials, layouts and other communication assets that give your brand a consistent visual identity.",
    intro:
      "Good design makes the message easier to understand and harder to forget. We develop logos, brand identities and marketing materials that are practical to produce and consistent across print and digital.",
    image: "/images/brand/work-asali-botanics.jpg",
    imageAlt:
      "Brand identity, label and graphic design work produced by JS CREATIVES",
    offerings: [
      "Logo development",
      "Brand identity",
      "Marketing creatives",
      "Advertising materials",
      "Layouts",
      "Communication assets",
      "Social media graphics",
      "Company profiles",
      "Product mockups",
      "Print-ready artwork",
    ],
    outcomes: [
      {
        title: "A clear visual identity",
        description:
          "Your logo and visual system are designed to work at every size, from a business card to a building sign.",
      },
      {
        title: "Production-ready files",
        description:
          "You receive artwork prepared for print, with the correct colour modes, bleeds and export formats.",
      },
      {
        title: "A consistent rollout",
        description:
          "We apply the design to stationery, merchandise and signage so the brand stays coherent.",
      },
    ],
    seoTitle: "Creative & Graphic Design in Kenya",
    seoDescription:
      "Creative and graphic design in Kenya: logo development, brand identity, marketing creatives, advertising materials, layouts and print-ready artwork.",
  },
  {
    slug: "promotional-marketing-materials",
    name: "Promotional & Marketing Solutions",
    shortName: "Promotional & Marketing Solutions",
    description:
      "High-impact promotional materials that help businesses communicate, advertise and connect with their target audiences. From roll-up banners and branded flags to stickers, posters and exhibition displays.",
    intro:
      "Whether you are exhibiting, launching a campaign or running a roadshow, the right promotional materials do more than fill a table. We produce pieces that are easy to set up, hard to miss and consistent with your brand.",
    image: "/images/brand/merch-banner.jpg",
    imageAlt:
      "Roll-up banner and promotional display materials produced by JS CREATIVES",
    offerings: [
      "Roll-up banners",
      "Branded flags",
      "Stickers",
      "Posters",
      "Exhibition displays",
      "Branded tents",
      "Banners",
      "Corporate gifts",
      "Promotional merchandise",
    ],
    outcomes: [
      {
        title: "Event-ready quality",
        description:
          "Materials are chosen for transport, setup and repeated use at activations and exhibitions.",
      },
      {
        title: "Visibility that fits",
        description:
          "We advise on sizes and placements so your message reads clearly from the intended distance.",
      },
      {
        title: "Coordinated campaigns",
        description:
          "Print, merchandise and giveaways can be produced together for a consistent campaign look.",
      },
    ],
    seoTitle: "Promotional & Marketing Solutions in Kenya",
    seoDescription:
      "Promotional and marketing solutions in Kenya: roll-up banners, branded flags, stickers, posters, exhibition displays and promotional merchandise.",
  },
  {
    slug: "event-branding",
    name: "Event & Exhibition Branding",
    shortName: "Event & Exhibition Branding",
    description:
      "End-to-end event branding solutions for conferences, product launches, exhibitions, corporate functions, celebrations and special occasions. We help create cohesive branded environments that leave a lasting impression.",
    intro:
      "Events are a chance for people to experience your brand in person. We brand the full environment, from the entrance and backdrop to the lanyards, merchandise and take-home gifts, so the experience feels considered from start to finish.",
    image: "/images/brand/work-orbit-tech.jpg",
    imageAlt:
      "Event and exhibition branding produced by JS CREATIVES for a corporate summit",
    offerings: [
      "Conferences",
      "Product launches",
      "Exhibitions",
      "Corporate functions",
      "Celebrations",
      "Special occasions",
      "Event backdrops",
      "Delegate lanyards and badges",
      "Directional signage",
      "Branded merchandise",
    ],
    outcomes: [
      {
        title: "A complete look",
        description:
          "Backdrops, signage, lanyards, merchandise and gifts are planned as one visual system.",
      },
      {
        title: "Deadline discipline",
        description:
          "Event work is planned backwards from your date, with approvals and delivery scheduled in advance.",
      },
      {
        title: "A lasting impression",
        description:
          "Guests leave with branded pieces that keep your event present long after the day is over.",
      },
    ],
    seoTitle: "Event & Exhibition Branding in Kenya",
    seoDescription:
      "Event and exhibition branding in Kenya for conferences, product launches, exhibitions, corporate functions, celebrations and special occasions.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceOptions = [
  ...services.map((service) => service.name),
  "Multiple services",
  "Other",
] as const;
