/**
 * Public address of the site. Set NEXT_PUBLIC_SITE_URL in the hosting panel
 * once the domain is bought (for example https://www.limainnovations.com).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.limainnovations.com").replace(/\/+$/, "");

/** Absolute URL for a path on this site. */
export function siteUrl(path = "/"): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
