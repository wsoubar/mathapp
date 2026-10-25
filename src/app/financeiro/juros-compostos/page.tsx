import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Juros compostos', alternates: { canonical: '/financeiro/juros-compostos' }, description: 'Projete o montante de um capital único com taxa e prazo informados.' };
export default function Page() { return <CalculatorPage title="Juros compostos" description="Projete o montante de um capital único com taxa e prazo informados." slug="juros-compostos" category="Financeiro"/>; }
