import { AppVersion } from '@/components/app-version';
import type { Metadata } from 'next';
import Link from 'next/link';
import { UnemploymentCalculatorForm } from '@/components/calculator/unemployment-calculator-form';

export const metadata: Metadata = {
  title: 'Estimativa de seguro-desemprego 2026',
  description: 'Simule o valor das parcelas do seguro-desemprego com os parâmetros oficiais publicados para 2026.',
  alternates: { canonical: '/trabalhista/seguro-desemprego' },
  robots: { index: false, follow: false },
};

export default function Page() {
  const title = 'Estimativa de seguro-desemprego 2026';
  return <><a className="skip-link" href="#main-content">Pular para o conteúdo</a><header className="site-header"><Link className="brand" href="/">Math<span className="brand-accent">App</span></Link><Link className="text-link" href="/">← Todas as calculadoras</Link></header><main id="main-content" className="calculator-page"><nav aria-label="Você está em"><Link href="/">Início</Link> / Trabalhista / <span aria-current="page">Seguro-desemprego</span></nav><span className="section-kicker">TRABALHISTA</span><h1>{title}</h1><p className="page-description">Estimativa para trabalhador formal com base na tabela do MTE vigente desde 11 de janeiro de 2026. Os critérios selecionados servem como conferência preliminar e não confirmam direito ao benefício.</p><UnemploymentCalculatorForm /><p className="disclaimer">Simulação informativa. O MTE analisa o requerimento, os documentos e os requisitos completos. Não substitui a solicitação oficial nem orientação profissional.</p></main><footer className="site-footer">MathApp · Seus dados permanecem neste navegador. · <AppVersion /></footer></>;
}
