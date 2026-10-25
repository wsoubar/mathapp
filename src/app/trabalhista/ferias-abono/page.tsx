import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de férias e abono',
  description: 'Estime férias adquiridas com remuneração fixa, faltas injustificadas e abono.',
  alternates: { canonical: '/trabalhista/ferias-abono' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de férias e abono" description="Estime férias de um período aquisitivo completo com remuneração mensal fixa. Períodos incompletos, afastamentos, médias variáveis e descontos não são calculados." slug="ferias-abono" category="Trabalhista" labor />;
}
