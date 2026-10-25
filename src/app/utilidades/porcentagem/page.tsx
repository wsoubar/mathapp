import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Porcentagem | MathApp', description: 'Calcule X% de um valor, aplique aumentos ou descontos e compare variações percentuais.' };
export default function Page() { return <CalculatorPage title="Porcentagem" description="Calcule X% de um valor, aplique aumentos ou descontos e compare variações percentuais." slug="porcentagem" category="Utilidades"/>; }
