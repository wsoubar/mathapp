import type { Metadata } from 'next';
import { CalculatorPage } from '@/components/calculator/calculator-page';
export const metadata: Metadata = { title: 'Diferença entre datas', alternates: { canonical: '/utilidades/diferenca-datas' }, description: 'Conte dias corridos entre duas datas civis e escolha se inclui as duas extremidades.' };
export default function Page() { return <CalculatorPage title="Diferença entre datas" description="Conte dias corridos entre duas datas civis e escolha se inclui as duas extremidades." slug="diferenca-datas" category="Utilidades"/>; }
