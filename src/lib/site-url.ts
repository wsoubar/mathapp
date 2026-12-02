/** Public canonical origin. Set NEXT_PUBLIC_SITE_URL for a custom deployment domain. */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return new URL(configured);
  if (process.env.GITHUB_PAGES === 'true') return new URL('https://wsoubar.github.io/mathapp/');
  const vercelHost = process.env.VERCEL_URL;
  return new URL(vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');
}

export function getSitePath(path: string): URL {
  const base = getSiteUrl();
  if (!base.pathname.endsWith('/')) base.pathname += '/';
  return new URL(path.replace(/^\/+/, ''), base);
}
