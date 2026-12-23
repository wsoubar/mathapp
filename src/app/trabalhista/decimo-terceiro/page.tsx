import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de 13º salário',
  description: 'Estimativa bruta do 13º para remuneração fixa ou variável e vínculo ativo até dezembro.',
  alternates: { canonical: '/trabalhista/decimo-terceiro' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de 13º salário" description="Estime os avos e o 13º bruto para vínculo ativo até dezembro, com salário fixo e parcelas variáveis. Desligamentos, afastamentos e descontos ficam fora do cálculo." slug="decimo-terceiro" category="Trabalhista" labor />;
}
