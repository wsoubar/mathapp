import type { MetadataRoute } from 'next';
import { getSitePath } from '@/lib/site-url';

export const dynamic = 'force-static';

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
  return routes.map((path) => ({ url: getSitePath(path === "/" ? "" : `${path}/`).toString(), changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }));
}
