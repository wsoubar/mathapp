import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de 13º salário',
  description: 'Estimativa bruta do 13º para remuneração mensal fixa e vínculo ativo até dezembro.',
  alternates: { canonical: '/trabalhista/decimo-terceiro' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de 13º salário" description="Calcule os avos do ano por data de admissão e remuneração mensal fixa. Esta versão não apura desligamentos, médias variáveis ou descontos." slug="decimo-terceiro" category="Trabalhista" labor />;
}
