'use client';

import { Printer } from 'lucide-react';

export function PrintResultButton() {
  return <button className="secondary-button print-button" type="button" onClick={() => window.print()}>
    <Printer size={16} aria-hidden="true" /> Imprimir ou salvar em PDF
  </button>;
}
