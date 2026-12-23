// Lightweight outbound click tracking for Microsoft Clarity and Vercel Web Analytics.
// Never sends natal chart data or PII — only the CTA placement name and destination URL.

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
    va?: (...args: unknown[]) => void;
  }
}

export const ARCHAIC_YAMES_ORIGIN = "https://archaic-yames.uk";
export const SUPPORT_EMAIL = "support@archaic-yames.uk";

/** Build an archaic-yames.uk URL tagged with UTM parameters so Cloudflare RUM and Clarity attribute clicks by placement. */
export function archaicYamesUrl(medium: string, campaign = "readings", path = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const params = new URLSearchParams({
    utm_source: "cunning",
    utm_medium: medium,
    utm_campaign: campaign,
  });
  return `${ARCHAIC_YAMES_ORIGIN}${cleanPath}?${params.toString()}`;
}

/** Fire a custom event to Microsoft Clarity and Vercel Web Analytics when a visitor clicks out to Archaic Yames or Whop. */
export function trackOutbound(eventName: string, destination: string): void {
  try {
    window.clarity?.("event", eventName);
    window.va?.("event", { name: eventName, data: { destination } });
  } catch {
    // Analytics is best-effort and must never block navigation.
  }
}
