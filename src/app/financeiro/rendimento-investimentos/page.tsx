import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Rendimento de investimentos', alternates: { canonical: '/financeiro/rendimento-investimentos' }, description: 'Projete o crescimento bruto com capital inicial e aportes mensais opcionais.' };
export default function Page() { return <CalculatorPage title="Rendimento de investimentos" description="Projete o crescimento bruto com capital inicial e aportes mensais opcionais." slug="rendimento-investimentos" category="Financeiro"/>; }
