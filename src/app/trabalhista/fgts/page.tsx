import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de depósito e multa do FGTS',
  description: 'Estime depósito mensal do FGTS por categoria e multa com base no saldo atualizado informado.',
  alternates: { canonical: '/trabalhista/fgts' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de depósito e multa do FGTS" description="Calcule o depósito mensal por categoria. Para estimar a multa de 40%, informe o saldo de depósitos atualizado com juros conforme o extrato da conta vinculada." slug="fgts" category="Trabalhista" labor />;
}
