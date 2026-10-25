import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de horas extras',
  description: 'Estime o valor bruto de horas extras com divisor informado e adicional mínimo de 50%.',
  alternates: { canonical: '/trabalhista/horas-extras' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de horas extras" description="Informe o divisor que se aplica ao seu contrato e à jornada. O adicional não pode ser menor que 50%; acordos coletivos podem prever percentuais maiores." slug="horas-extras" category="Trabalhista" labor />;
}
