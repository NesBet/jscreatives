export const PRODUCT_CATEGORIES = [
  'APPAREL_CLOTHING',
  'OFFICE_STATIONERY',
  'PROMOTIONAL_MERCHANDISE',
  'MARKETING_MATERIALS',
  'PERSONALIZED_GIFTS',
  'BAGS_ACCESSORIES',
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  APPAREL_CLOTHING: 'Apparel & Clothing',
  OFFICE_STATIONERY: 'Office & Corporate Stationery',
  PROMOTIONAL_MERCHANDISE: 'Promotional Merchandise',
  MARKETING_MATERIALS: 'Marketing & Display Materials',
  PERSONALIZED_GIFTS: 'Corporate & Personalized Gifts',
  BAGS_ACCESSORIES: 'Packaging & Print Products',
}

export const PRINT_METHODS = [
  'SCREEN_PRINT',
  'DTF',
  'EMBROIDERY',
  'UV_PRINT',
  'SUBLIMATION',
  'OFFSET',
  'VINYL',
  'DIGITAL',
] as const

export type PrintMethodValue = (typeof PRINT_METHODS)[number]

export const PRINT_METHOD_LABELS: Record<PrintMethodValue, string> = {
  SCREEN_PRINT: 'Screen Print',
  DTF: 'DTF Transfer',
  EMBROIDERY: 'Embroidery',
  UV_PRINT: 'UV Print',
  SUBLIMATION: 'Sublimation',
  OFFSET: 'Offset Print',
  VINYL: 'Vinyl Print',
  DIGITAL: 'Digital Print',
}

export const CATEGORY_DESCRIPTIONS: Record<ProductCategory, string> = {
  APPAREL_CLOTHING:
    'Customized T-shirts, polo shirts, hoodies, corporate shirts, overalls, dustcoats, aprons and reflective wear.',
  OFFICE_STATIONERY:
    'Business cards, notebooks, diaries, pens, letterheads, folders, envelopes and other essential office materials.',
  PROMOTIONAL_MERCHANDISE:
    'Branded mugs, water bottles, caps, tote bags, keyholders, wristbands and promotional accessories.',
  MARKETING_MATERIALS:
    'Roll-up banners, posters, stickers, branded flags, backdrops and large-format graphics.',
  PERSONALIZED_GIFTS:
    'Customized gift sets, executive merchandise, branded accessories and personalized products for clients, employees and business partners.',
  BAGS_ACCESSORIES:
    'Customized packaging, labels, product stickers, branded boxes and other printed materials designed to enhance product presentation.',
}

export const PRODUCT_PER_PAGE = 12

export const ORDER_NOTES_MAX = 1000

export function categoryLabel(value: string): string {
  return CATEGORY_LABELS[value as ProductCategory] ?? value
}

export function printMethodLabel(value: string): string {
  return PRINT_METHOD_LABELS[value as PrintMethodValue] ?? value
}
