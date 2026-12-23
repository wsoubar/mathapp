import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de depósito e multa do FGTS',
  description: 'Estime depósito mensal do FGTS por categoria e multa com base no saldo atualizado informado.',
  alternates: { canonical: '/trabalhista/fgts' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de depósito e multa do FGTS" description="Calcule o depósito mensal por categoria. Para estimar a multa por dispensa sem justa causa ou extinção por acordo, informe a base do FGTS para fins rescisórios do vínculo." slug="fgts" category="Trabalhista" labor />;
}
