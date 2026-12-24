import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Appends Sanity's Content-Disposition attachment query parameter so uploaded CV
 * PDFs download directly with a clean human-readable filename.
 */
export function formatCvDownloadUrl(url: string): string {
  if (!url) return url;
  if (url.includes("cdn.sanity.io/files/") && !url.includes("dl=")) {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}dl=Ashenafi_Bizuwork_CV.pdf`;
  }
  return url;
}
