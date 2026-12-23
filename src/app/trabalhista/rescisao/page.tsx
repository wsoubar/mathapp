import { AppVersion } from '@/components/app-version';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SeveranceForm } from '@/calculators/labor/severance/severance-form';

export const metadata: Metadata = {
  title: 'Estimativa limitada de rescisão CLT',
  description: 'Estime algumas verbas brutas em dispensa sem justa causa de empregado mensalista com remuneração fixa.',
  alternates: { canonical: '/trabalhista/rescisao' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <><a className="skip-link" href="#main-content">Pular para o conteúdo</a><header className="site-header"><Link className="brand" href="/">Math<span className="brand-accent">App</span></Link><Link className="text-link" href="/">← Todas as calculadoras</Link></header><main id="main-content" className="calculator-page"><nav aria-label="Você está em"><Link href="/">Início</Link> / Trabalhista / <span aria-current="page">Rescisão CLT</span></nav><span className="section-kicker">TRABALHISTA</span><h1>Estimativa limitada de rescisão CLT</h1><p className="page-description">Cenário restrito à dispensa sem justa causa de empregado mensalista com remuneração fixa. O cálculo é bruto e parcial; aviso-prévio permanece manual.</p><SeveranceForm /><aside className="disclaimer"><strong>Estimativa parcial, não TRCT.</strong> Confira todas as verbas com profissional habilitado. Esta rota permanece sem indexação até revisão jurídica independente.</aside></main><footer className="site-footer">MathApp · Seus dados permanecem neste navegador. · <AppVersion /></footer></>;
}
