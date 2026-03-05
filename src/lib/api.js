/**
 * Base URL for server-side API calls (e.g. fetch(/api/laptops)).
 * On Vercel: VERCEL_URL is set automatically.
 * On Railway: set NEXT_PUBLIC_BASE_URL or we use RAILWAY_STATIC_URL when available.
 */
export function getApiBaseUrl() {
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (process.env.RAILWAY_STATIC_URL) {
    const url = process.env.RAILWAY_STATIC_URL;
    return url.startsWith("http") ? url.replace(/\/$/, "") : `https://${url}`;
  }
  if (process.env.RAILWAY_PUBLIC_DOMAIN) {
    return `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`;
  }
  return "http://localhost:3000";
}
