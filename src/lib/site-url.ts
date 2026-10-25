/** Public canonical origin. Set NEXT_PUBLIC_SITE_URL for a custom deployment domain. */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return new URL(configured);
  const vercelHost = process.env.VERCEL_URL;
  return new URL(vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');
}
