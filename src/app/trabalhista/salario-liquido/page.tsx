import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';

export const metadata: Metadata = {
  title: 'Estimativa de salário líquido — 2026',
  description: 'Simule INSS e IRRF de uma remuneração mensal pelas regras oficiais versionadas de 2026.',
  alternates: { canonical: '/trabalhista/salario-liquido' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CalculatorPage title="Estimativa de salário líquido — 2026" description="Simule uma remuneração mensal para empregado, doméstico ou trabalhador avulso. A competência é limitada a 2026; múltiplos vínculos e situações especiais não estão cobertos." slug="salario-liquido" category="Trabalhista" labor />;
}
