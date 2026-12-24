export const brandLogo = {
  url: "/jscreatives.webp",
  alt: "JS CREATIVES logo",
} as const;

export const site = {
  name: "JS CREATIVES",
  shortName: "JS CREATIVES",
  logo: brandLogo.url,
  legalName: "JS CREATIVES",
  tagline: "Creativity. Quality. Impact.",
  brandSignature:
    "Creative Solutions. Exceptional Printing. Distinctive Branding.",
  positioning: "Creative design, printing and integrated branding solutions",
  description:
    "JS CREATIVES helps businesses, institutions and individuals communicate their identity with distinction through strategic design, quality production and professional branding.",
  audience:
    "SMEs, corporates, NGOs, institutions, entrepreneurs and individuals",
  mission:
    "To help individuals, businesses, organizations and institutions bring their ideas to life through quality printing, professional branding, customized merchandise and thoughtful creative solutions, delivered with consistency and care.",
  vision:
    "To be the trusted partner brands turn to when they want to stand out, show up professionally and be remembered, across Kenya and beyond.",
  promise:
    "To make professional branding accessible through thoughtful creativity, reliable production and uncompromising attention to quality.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://jscreatives.com",
  phone: "+254792232027",
  phoneDisplay: "+254 792 232 027",
  whatsapp: "254792232027",
  whatsappMessage:
    "Hello JS CREATIVES team, I would like to request a quotation for your design, printing and branding services.",
  email: "salesjscreatives@gmail.com",
  streetAddress: "Ramogi House, Luthuli Avenue, 3rd Floor, Room 319",
  shortLocation: "Ramogi House, Luthuli Ave, Nairobi",
  city: "Nairobi",
  country: "Kenya",
  location: "Ramogi House, Luthuli Avenue, 3rd Floor, Room 319, Nairobi, Kenya",
  mapUrl: "https://maps.app.goo.gl/Bapufz9LULTiqvby7",
  locationNote: "Serving brands across Kenya and East Africa.",
  hours: [
    { days: "Monday to Friday", time: "8:00 AM to 6:00 PM" },
    { days: "Saturday", time: "9:00 AM to 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/products", label: "Our Products" },
  { href: "/portfolio", label: "Our Portfolio" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/jscreatives__/",
    handle: "@jscreatives__",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Nyambstyles/",
    handle: "JS CREATIVES",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@jscreatives",
    handle: "@jscreatives",
  },
  {
    label: "WhatsApp",
    href: whatsappUrl,
    handle: "+254 792 232 027",
  },
] as const;

export const whyChoose = [
  {
    title: "Quality Without Compromise",
    description:
      "We prioritize excellent materials, professional finishing and attention to detail to ensure every deliverable reflects positively on your brand.",
    icon: "shield",
  },
  {
    title: "Comprehensive Creative Solutions",
    description:
      "From concept development and design to printing, customization and final production, we provide a coordinated approach to brand execution.",
    icon: "layers",
  },
  {
    title: "Professional Expertise",
    description:
      "We combine creative thinking, production knowledge and practical brand solutions to meet the diverse needs of our clients.",
    icon: "sparkles",
  },
  {
    title: "Customized to Your Requirements",
    description:
      "Every organization has unique branding objectives. We tailor our solutions to your specifications, quantities, preferences and intended application.",
    icon: "customize",
  },
  {
    title: "Value-Driven Pricing",
    description:
      "We offer competitive and flexible solutions that balance quality, functionality and affordability.",
    icon: "value",
  },
  {
    title: "Dependable Service & Delivery",
    description:
      "We value professional communication, efficient project coordination and agreed delivery timelines.",
    icon: "delivery",
  },
  {
    title: "Attention to Detail",
    description:
      "We understand that consistency matters. Every colour, placement, finish and design element contributes to how your brand is perceived.",
    icon: "detail",
  },
] as const;

export const coreValues = [
  {
    title: "Creativity",
    description:
      "We approach every brief with fresh thinking, shaping ideas into clear, purposeful visual solutions.",
  },
  {
    title: "Quality",
    description:
      "We pay close attention to materials, finishing and consistency so every piece reflects a professional standard.",
  },
  {
    title: "Impact",
    description:
      "We design with the audience and intended outcome in mind so every brand touchpoint communicates with purpose.",
  },
  {
    title: "Integrity",
    description:
      "We are transparent in our recommendations, quotations, timelines and project communication.",
  },
  {
    title: "Professionalism",
    description:
      "We manage every project with care, accountability and respect for your brand standards.",
  },
  {
    title: "Reliability",
    description:
      "We follow through on agreed deliverables and keep you informed from concept through delivery.",
  },
] as const;

export const homeProcess = [
  {
    step: "01",
    title: "Consultation & Briefing",
    description:
      "Share your requirements, project objectives, preferred specifications and quantities. Our team helps establish the best approach for your project.",
  },
  {
    step: "02",
    title: "Quotation & Project Planning",
    description:
      "We assess your needs and provide a detailed quotation outlining the proposed solution, production requirements and estimated turnaround time.",
  },
  {
    step: "03",
    title: "Creative Development & Approval",
    description:
      "Where required, our design team prepares artwork, layouts or product mockups for your review and approval before production begins.",
  },
  {
    step: "04",
    title: "Production & Quality Control",
    description:
      "Your project proceeds to production, with attention given to specifications, finishing, consistency and overall quality.",
  },
  {
    step: "05",
    title: "Collection & Delivery",
    description:
      "Upon completion, your order is prepared for collection or delivery, ensuring a smooth experience from enquiry to final handover.",
  },
] as const;

export const detailedProcess = [
  {
    step: "01",
    title: "Consultation & Briefing",
    description:
      "Share your requirements, project objectives, preferred specifications and quantities. Our team will help establish the best approach for your project.",
    note: "Share your project objectives, specifications, quantities and deadline.",
  },
  {
    step: "02",
    title: "Quotation & Project Planning",
    description:
      "We assess your needs and provide a detailed quotation outlining the proposed solution, production requirements and estimated turnaround time.",
    note: "Your quotation confirms scope, production requirements and estimated turnaround.",
  },
  {
    step: "03",
    title: "Creative Development & Approval",
    description:
      "Where required, our design team prepares artwork, layouts or product mockups for your review and approval before production begins.",
    note: "Production begins only after you approve the artwork or mockup.",
  },
  {
    step: "04",
    title: "Production & Quality Control",
    description:
      "Your project proceeds to production, with attention given to specifications, finishing, consistency and overall quality.",
    note: "Specifications, finishing and consistency are checked against the approved sample.",
  },
  {
    step: "05",
    title: "Collection & Delivery",
    description:
      "Upon completion, your order is prepared for collection or delivery, ensuring a smooth experience from enquiry to final handover.",
    note: "Collection or delivery is confirmed for your event or project date.",
  },
] as const;

export const stats = [
  { value: "6", label: "Service categories" },
  { value: "6", label: "Product categories" },
  { value: "5", label: "Process stages" },
  { value: "1", label: "Nairobi studio" },
] as const;

export const socialGallery = [
  {
    image: "/images/brand/work-orbit-tech.jpg",
    caption: "Launch merchandise for Orbit Tech",
  },
  {
    image: "/images/brand/work-nova-athletics.jpg",
    caption: "Team kit for Nova Athletics",
  },
  {
    image: "/images/brand/work-kiri-coffee.jpg",
    caption: "Retail packaging for Kiri Coffee",
  },
  {
    image: "/images/brand/merch-notebook.jpg",
    caption: "Branded notebooks in production",
  },
  {
    image: "/images/brand/work-mara-co.jpg",
    caption: "Storefront signage for Mara & Co.",
  },
  {
    image: "/images/brand/merch-tee.jpg",
    caption: "Custom T-shirt branding",
  },
] as const;
