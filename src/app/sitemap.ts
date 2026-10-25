import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

const routes = [
  '/',
  '/utilidades/porcentagem',
  '/utilidades/diferenca-datas',
  '/financeiro/juros-compostos',
  '/financeiro/financiamento',
  '/financeiro/rendimento-investimentos',
  '/veiculos/gasolina-etanol',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return routes.map((path) => ({ url: new URL(path, base).toString(), changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }));
}
