import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "../env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlForSanityImage(source: unknown): string | null {
  if (!builder || !source) return null;
  try {
    return builder.image(source as Parameters<typeof builder.image>[0]).auto("format").quality(85).url();
  } catch {
    return null;
  }
}
