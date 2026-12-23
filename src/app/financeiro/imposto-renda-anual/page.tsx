import { AppVersion } from '@/components/app-version';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnualIncomeTaxBr2026Form } from '@/components/calculator/annual-income-tax-br-2026-form';

export const metadata: Metadata = {
  title: 'Estimativa anual de IRPF 2026 (exercício 2027)',
  description: 'Simule uma estimativa limitada do imposto anual conforme a tabela oficial de 2026, com memória de cálculo e limitações explícitas.',
  alternates: { canonical: '/financeiro/imposto-renda-anual' },
  robots: { index: false, follow: false },
};
export default function Page() {
  return <><a className="skip-link" href="#main-content">Pular para o conteúdo</a><header className="site-header"><Link className="brand" href="/">Math<span className="brand-accent">App</span></Link><Link className="text-link" href="/">← Todas as calculadoras</Link></header><main id="main-content" className="calculator-page"><nav aria-label="Você está em"><Link href="/">Início</Link> / Financeiro / <span aria-current="page">IRPF anual</span></nav><span className="section-kicker">FINANCEIRO</span><h1>Estimativa anual de IRPF 2026</h1><p className="page-description">Exercício 2027, ano-calendário 2026. Informe rendimentos tributáveis, deduções, antecipações e total de rendimentos para verificar o limite desta versão.</p><AnnualIncomeTaxBr2026Form/><p className="disclaimer">Simulação informativa parcial. Não é declaração completa, não substitui o programa da Receita Federal nem revisão contábil. Esta página não calcula IRRF mensal.</p></main><footer className="site-footer">MathApp · Seus dados permanecem neste navegador. · <AppVersion /></footer></>;
}
