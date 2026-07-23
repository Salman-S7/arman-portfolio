const FALLBACK_SITE_URL = "http://localhost:3000";

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  const candidate =
    configuredUrl || (vercelUrl ? `https://${vercelUrl}` : FALLBACK_SITE_URL);

  try {
    const url = new URL(candidate);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return new URL(FALLBACK_SITE_URL);
    }

    return new URL(url.origin);
  } catch {
    return new URL(FALLBACK_SITE_URL);
  }
}
