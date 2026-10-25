import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Gasolina ou etanol', alternates: { canonical: '/veiculos/gasolina-etanol' }, description: 'Compare custo por quilômetro usando preço e consumo informados para cada combustível.' };
export default function Page() { return <CalculatorPage title="Gasolina ou etanol" description="Compare custo por quilômetro usando preço e consumo informados para cada combustível." slug="gasolina-etanol" category="Veículos"/>; }
