import type { Prisma } from "@prisma/client";
import {
  PRINT_METHODS,
  PRODUCT_CATEGORIES,
  type PrintMethodValue,
  type ProductCategory,
} from "@/constants";
import type { CatalogOption, CatalogProduct } from "@/content/catalog";
import type { MediaValue } from "@/lib/media-types";
import { prisma } from "@/lib/prisma";
import { resolveProductMedia } from "@/lib/product-media";
import {
  getSiteImageMap,
  resolveSiteImage,
  type ResolvedSiteImage,
} from "@/lib/site-images";

const productInclude = {
  images: { orderBy: { sortOrder: "asc" } },
  variants: true,
} satisfies Prisma.ProductInclude;

type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

export interface StorefrontProduct extends CatalogProduct {
  media: MediaValue;
}

export interface StorefrontProductDetail extends StorefrontProduct {
  gallery: MediaValue[];
}

interface StorefrontProductQuery {
  category?: ProductCategory;
  excludeSlug?: string;
  featured?: boolean;
  limit?: number;
  preferredSlugs?: string[];
  siteImages?: Map<string, ResolvedSiteImage>;
}

const categorySet = new Set<string>(PRODUCT_CATEGORIES);
const printMethodSet = new Set<string>(PRINT_METHODS);
const fallbackImage = "/jscreatives.webp";

function isProductCategory(value: string): value is ProductCategory {
  return categorySet.has(value);
}

function isPrintMethod(value: string): value is PrintMethodValue {
  return printMethodSet.has(value);
}

function mapProduct(
  row: ProductWithRelations,
  siteImages: Map<string, ResolvedSiteImage>
): { product: StorefrontProduct; gallery: MediaValue[] } | null {
  if (!isProductCategory(row.category) || !isPrintMethod(row.printMethod)) {
    return null;
  }

  const siteMedia = resolveSiteImage(siteImages, `product:${row.slug}:image`);
  const fallbackMedia: MediaValue = {
    mediaKind: siteMedia.mediaKind,
    url: siteMedia.url || fallbackImage,
    embedUrl: siteMedia.embedUrl,
    altText: siteMedia.altText || row.name,
  };
  const storedMedia = row.images
    .filter((image) => image.url || image.embedUrl)
    .map<MediaValue>((image) => ({
      mediaKind: image.mediaKind,
      url: image.url,
      embedUrl: image.embedUrl,
      altText: image.altText || row.name,
    }));
  const resolvedPrimary = resolveProductMedia(siteMedia, storedMedia[0]);
  const primaryMedia =
    resolvedPrimary.url || resolvedPrimary.embedUrl
      ? resolvedPrimary
      : fallbackMedia;
  const gallery = siteMedia.isOverride
    ? [fallbackMedia]
    : storedMedia.length > 0
      ? storedMedia
      : [fallbackMedia];
  const imageMedia = gallery.find(
    (item) => item.mediaKind === "IMAGE" && item.url
  );
  const options: CatalogOption[] = row.variants.map((variant) => ({
    label: variant.option,
    stock: variant.stock,
    ...(variant.priceOverride != null
      ? { priceOverride: Number(variant.priceOverride) }
      : {}),
  }));

  return {
    product: {
      name: row.name,
      slug: row.slug,
      description: row.description,
      category: row.category,
      printMethod: row.printMethod,
      material: row.material,
      turnaround: row.turnaround,
      basePrice: Number(row.basePrice),
      featured: row.featured,
      image: imageMedia?.url || fallbackImage,
      colors: row.colors,
      customization: row.customization,
      options,
      media: primaryMedia,
    },
    gallery,
  };
}

export async function getStorefrontProducts({
  category,
  excludeSlug,
  featured,
  limit,
  preferredSlugs,
  siteImages,
}: StorefrontProductQuery = {}): Promise<StorefrontProduct[]> {
  const where: Prisma.ProductWhereInput = { active: true };

  if (featured) where.featured = true;
  if (category) where.category = category;
  if (excludeSlug) where.slug = { not: excludeSlug };

  const [images, rows] = await Promise.all([
    siteImages ? Promise.resolve(siteImages) : getSiteImageMap(),
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "asc" },
      take: preferredSlugs?.length ? undefined : limit,
      include: productInclude,
    }),
  ]);

  const products: StorefrontProduct[] = [];

  for (const row of rows) {
    const entry = mapProduct(row, images);
    if (entry) products.push(entry.product);
  }

  if (preferredSlugs?.length) {
    const order = new Map(
      preferredSlugs.map((slug, index) => [slug, index])
    );
    products.sort((a, b) => {
      const aOrder = order.get(a.slug);
      const bOrder = order.get(b.slug);
      if (aOrder != null && bOrder != null) return aOrder - bOrder;
      if (aOrder != null) return -1;
      if (bOrder != null) return 1;
      return 0;
    });
  }

  return limit ? products.slice(0, limit) : products;
}

export async function getStorefrontProduct(
  slug: string,
  siteImages?: Map<string, ResolvedSiteImage>
): Promise<StorefrontProductDetail | null> {
  const [images, row] = await Promise.all([
    siteImages ? Promise.resolve(siteImages) : getSiteImageMap(),
    prisma.product.findFirst({
      where: { slug, active: true },
      include: productInclude,
    }),
  ]);

  if (!row) return null;

  const entry = mapProduct(row, images);
  if (!entry) return null;

  return { ...entry.product, gallery: entry.gallery };
}

export async function getStorefrontProductNames(): Promise<string[]> {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "asc" },
    select: { name: true },
  });

  return products.map((product) => product.name);
}

export async function getStorefrontProductSlugs(): Promise<string[]> {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "asc" },
    select: { slug: true },
  });

  return products.map((product) => product.slug);
}
