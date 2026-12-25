import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import { sanityClient } from "sanity:client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageObject } from "./SanityImage.astro";

const builder = createImageUrlBuilder(sanityClient);

export interface PreloadImageConfig {
  href?: string;
  imagesrcset?: string;
  imagesizes?: string;
  media?: string;
  type?: string;
}

export const HERO_WIDTHS = [640, 960, 1280, 1600, 1920, 2560];
export const SPLIT_CARD_WIDTHS = [480, 768, 1024, 1440];
export const GALLERY_CARD_WIDTHS = [320, 480, 640, 800, 1024, 1440];

export async function getHeroPreloadImage({
  sanityImage,
  localImage,
  media = "(min-width: 48rem)",
  sizes = "100vw",
  quality = 85,
}: {
  sanityImage?: SanityImageObject | null;
  localImage?: ImageMetadata;
  media?: string;
  sizes?: string;
  quality?: number;
}): Promise<PreloadImageConfig | undefined> {
  const assetRef = sanityImage?.asset?._ref;
  const validRef = /^image-[A-Za-z0-9]+-\d+x\d+-[a-z]+$/.test(assetRef ?? "");

  if (validRef && sanityImage && assetRef) {
    const match = assetRef.match(/^image-[A-Za-z0-9]+-(\d+)x(\d+)-[a-z]+$/);
    const intrinsicWidth = match ? parseInt(match[1], 10) : 0;

    const effectiveWidths = HERO_WIDTHS.filter(
      (w) => !intrinsicWidth || w <= intrinsicWidth,
    );
    if (effectiveWidths.length === 0 && intrinsicWidth > 0) {
      effectiveWidths.push(intrinsicWidth);
    }

    const base = builder
      .image(sanityImage)
      .auto("format")
      .quality(quality)
      .fit("max");

    const imagesrcset = effectiveWidths
      .map((w) => `${base.width(w).url()} ${w}w`)
      .join(", ");

    return {
      imagesrcset,
      imagesizes: sizes,
      media,
    };
  }

  if (localImage) {
    const effectiveWidths = HERO_WIDTHS.filter((w) => w <= localImage.width);
    if (effectiveWidths.length === 0) {
      effectiveWidths.push(localImage.width);
    }

    const avifImgs = await Promise.all(
      effectiveWidths.map((width) =>
        getImage({ src: localImage, width, format: "avif", quality }),
      ),
    );

    const imagesrcset = avifImgs
      .map((img, i) => `${img.src} ${effectiveWidths[i]}w`)
      .join(", ");

    return {
      imagesrcset,
      imagesizes: sizes,
      media,
      type: "image/avif",
    };
  }

  return undefined;
}
