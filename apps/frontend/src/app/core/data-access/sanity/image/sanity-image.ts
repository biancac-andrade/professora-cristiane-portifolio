import imageUrlBuilder from '@sanity/image-url';

import { createSanityClient, isSanityConfigured } from '../client/sanity.client';
import type { SanityImage } from '../models/sanity.models';

let cachedBuilder: ReturnType<typeof imageUrlBuilder> | null | undefined;

function imageBuilder() {
  if (cachedBuilder === undefined) {
    cachedBuilder = isSanityConfigured() ? imageUrlBuilder(createSanityClient()) : null;
  }
  return cachedBuilder;
}

export function resetSanityImageCache(): void {
  cachedBuilder = undefined;
}

let imageUrlOverride: ((source: SanityImage | undefined, width?: number) => string | null) | undefined;

export function setSanityImageUrlOverride(
  fn: ((source: SanityImage | undefined, width?: number) => string | null) | undefined,
): void {
  imageUrlOverride = fn;
}

export function sanityImageUrl(source: SanityImage | undefined, width = 900): string | null {
  if (imageUrlOverride) {
    return imageUrlOverride(source, width);
  }
  const builder = imageBuilder();
  if (!source || !builder) {
    return null;
  }
  return builder.image(source).width(width).quality(80).auto('format').url();
}