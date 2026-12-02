import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSitePath, getSiteUrl } from '@/lib/site-url';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

afterEach(() => vi.unstubAllEnvs());

describe('URLs do GitHub Pages', () => {
  it('preserva o subdiretório no sitemap e no robots', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('GITHUB_PAGES', 'true');
    expect(getSiteUrl().toString()).toBe('https://wsoubar.github.io/mathapp/');
    expect(getSitePath('/utilidades/porcentagem/').toString()).toBe('https://wsoubar.github.io/mathapp/utilidades/porcentagem/');
    expect(robots().sitemap).toBe('https://wsoubar.github.io/mathapp/sitemap.xml');
    expect(sitemap().map(({ url }) => url)).toContain('https://wsoubar.github.io/mathapp/utilidades/porcentagem/');
    expect(sitemap().every(({ url }) => !url.includes('/trabalhista/') && !url.includes('/imposto-renda-anual/'))).toBe(true);
  });
});
