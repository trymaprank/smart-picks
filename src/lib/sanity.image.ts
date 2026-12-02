import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "./sanity.client";
import { getSanityConfig } from "./env";

export const sanityImage = createImageUrlBuilder(sanityClient);

type SanityImageSource = any;

function canBuildImageUrl(source: SanityImageSource) {
  const { projectId, dataset } = getSanityConfig();
  if (!projectId || !dataset) return false;
  if (!source) return false;
  return true;
}

export function urlForImage(source: SanityImageSource, options?: { width?: number }) {
  if (!canBuildImageUrl(source)) return null;

  const width = options?.width ?? 1200;
  return sanityImage.image(source).auto("format").fit("max").width(width).url();
}

export function srcSetForImage(source: SanityImageSource, widths = [360, 600, 960, 1200]) {
  if (!canBuildImageUrl(source)) return "";

  return widths
    .map((w) => {
      const url = urlForImage(source, { width: w });
      return url ? `${url} ${w}w` : "";
    })
    .filter(Boolean)
    .join(", ");
}

