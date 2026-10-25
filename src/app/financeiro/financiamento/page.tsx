import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Financiamento | MathApp', description: 'Compare parcelas estimadas nos sistemas SAC ou Price.' };
export default function Page() { return <CalculatorPage title="Financiamento" description="Compare parcelas estimadas nos sistemas SAC ou Price." slug="financiamento" category="Financeiro"/>; }
