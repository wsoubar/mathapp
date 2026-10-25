import Decimal from "decimal.js";
import { percentageSchema } from "./schema";
import type { PercentageInput } from "./schema";
import type { PercentageResult } from "./types";

function decimal(value: string): Decimal {
  return new Decimal(value.replace(",", "."));
}

function result(operation: PercentageInput["operation"], value: Decimal, unit: PercentageResult["unit"], formula: string, steps: string[], warnings: string[] = []): PercentageResult {
  return { operation, value: value.toString(), unit, formula, steps, assumptions: ["Os valores são tratados como números decimais sem unidade monetária presumida.", "Nenhum arredondamento é aplicado pelo motor; a apresentação decide a formatação."], warnings };
}

/** Calculates one percentage operation without relying on binary floating-point arithmetic. */
export function calculatePercentage(rawInput: unknown): PercentageResult {
  const input = percentageSchema.parse(rawInput);
  if (input.operation === "variation") {
    const initial = decimal(input.initialValue);
    const final = decimal(input.finalValue);
    const change = final.minus(initial);
    const percentage = change.div(initial).times(100);
    return result(input.operation, percentage, "percentual", "((valor final − valor inicial) ÷ valor inicial) × 100", [
      `Variação absoluta: ${change.toString()}.`,
      `(${change.toString()} ÷ ${initial.toString()}) × 100 = ${percentage.toString()}%.`,
    ]);
  }

  const percentage = decimal(input.percentage);
  const base = decimal(input.value);
  if (input.operation === "percent-of") {
    const amount = base.times(percentage).div(100);
    return result(input.operation, amount, "valor", "(percentual ÷ 100) × valor", [
      `(${percentage.toString()} ÷ 100) × ${base.toString()} = ${amount.toString()}.`,
    ]);
  }
  const factor = input.operation === "increase" ? new Decimal(1).plus(percentage.div(100)) : new Decimal(1).minus(percentage.div(100));
  const amount = base.times(factor);
  const operationName = input.operation === "increase" ? "Aumento" : "Desconto";
  const warnings = percentage.isNegative() ? [`O percentual informado é negativo; o sentido matemático do ${operationName.toLowerCase()} é invertido.`] : [];
  return result(input.operation, amount, "valor", input.operation === "increase" ? "valor × (1 + percentual ÷ 100)" : "valor × (1 − percentual ÷ 100)", [
    `Fator aplicado: ${factor.toString()}.`,
    `${base.toString()} × ${factor.toString()} = ${amount.toString()}.`,
  ], warnings);
}
