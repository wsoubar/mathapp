import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de férias e abono',
  description: 'Estime férias adquiridas com faltas injustificadas, abono e dias gozados fora do prazo.',
  alternates: { canonical: '/trabalhista/ferias-abono' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de férias e abono" description="Estime férias de um período aquisitivo completo e informe os dias de descanso gozados depois do prazo legal de concessão. Use uma base mensal com as médias e adicionais já apurados." slug="ferias-abono" category="Trabalhista" labor />;
}
