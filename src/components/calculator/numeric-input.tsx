'use client';

import { useState, type ComponentProps } from 'react';

export type NumericKind = 'money' | 'price' | 'percentage' | 'integer' | 'decimal' | 'year';

export function parseNumericInput(text: string, kind: NumericKind): string {
  let value = text.trim();
  if (kind === 'money' || kind === 'price') value = value.replace(/^R\$\s*/, '');
  if (kind === 'percentage') value = value.replace(/\s*%$/, '');
  if (/^[+-]?\d{1,3}(?:\.\d{3})+,\d*$/.test(value)
      || (/^[+-]?\d{1,3}(?:\.\d{3})+$/.test(value) && (kind === 'integer' || value.split('.').length > 2))) {
    value = value.replaceAll('.', '');
  }
  value = value.replace(',', '.');
  return /^([+-]?\d+)\.$/.test(value) ? value.slice(0, -1) : value;
}

export function numericInteger(value: string): number {
  return /^-?\d+$/.test(value) ? Number(value) : NaN;
}

export function formatNumericInput(value: string, kind: NumericKind): string {
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return value;
  if (kind === 'year' || (kind === 'integer' && value.includes('.'))) return value;
  const [whole, fraction = ''] = value.split('.');
  const grouped = (/[0-9]/.test(whole) ? whole : `${whole}0`).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const decimals = kind === 'money' || kind === 'price' ? fraction.padEnd(2, '0') : fraction;
  const number = decimals ? `${grouped},${decimals}` : grouped;
  if (kind === 'money' || kind === 'price') return `R$ ${number}`;
  return kind === 'percentage' ? `${number}%` : number;
}

type NumericInputProps = Omit<ComponentProps<'input'>, 'type' | 'value' | 'onChange' | 'inputMode'> & {
  kind: NumericKind;
  value: string;
  onValueChange: (value: string) => void;
};

export function NumericInput({ kind, value, onValueChange, onBlur, ...props }: NumericInputProps) {
  const [draft, setDraft] = useState<string | null>(null);

  return <input
    {...props}
    type="text"
    inputMode={kind === 'integer' || kind === 'year' ? 'numeric' : 'decimal'}
    value={draft ?? formatNumericInput(value, kind)}
    onChange={(event) => {
      const text = event.target.value;
      setDraft(text);
      onValueChange(parseNumericInput(text, kind));
    }}
    onBlur={(event) => {
      setDraft(null);
      onBlur?.(event);
    }}
  />;
}
