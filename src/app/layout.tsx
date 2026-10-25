import type { Metadata } from 'next';
import './globals.css';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: { default: 'MathApp | Calcule com clareza', template: '%s | MathApp' },
  description: 'Calculadoras gratuitas e transparentes para decisões financeiras, veículos e utilidades.',
  metadataBase: getSiteUrl(),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: { locale: 'pt_BR', type: 'website', siteName: 'MathApp' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
