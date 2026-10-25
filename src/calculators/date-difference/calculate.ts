import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { dateDifferenceSchema } from "./schema";
import type { DateDifferenceResult } from "./types";

/** Counts calendar days between civil dates, normalizing their order. */
export function calculateDateDifference(rawInput: unknown): DateDifferenceResult {
  const input = dateDifferenceSchema.parse(rawInput);
  const start = parseISO(input.startDate);
  const end = parseISO(input.endDate);
  const distance = Math.abs(differenceInCalendarDays(end, start));
  const days = distance + (input.inclusivity === "inclusive" ? 1 : 0);
  const first = input.startDate <= input.endDate ? start : end;
  const last = input.startDate <= input.endDate ? end : start;
  return {
    days,
    unit: "dias corridos",
    inclusivity: input.inclusivity,
    formula: input.inclusivity === "exclusive"
      ? "|data final − data inicial| em dias corridos"
      : "|data final − data inicial| + 1 (extremos inclusivos)",
    steps: [
      `Intervalo em ordem cronológica: ${format(first, "dd/MM/yyyy")} a ${format(last, "dd/MM/yyyy")}.`,
      `Diferença de calendário: ${distance} dia(s).`,
      ...(input.inclusivity === "inclusive" ? ["Inclusão das duas datas extremas: soma de 1 dia."] : ["Contagem exclusiva: não se soma dia às datas extremas."]),
      `Total: ${days} dia(s) corrido(s).`,
    ],
    assumptions: [
      "As entradas são datas civis no calendário gregoriano, sem horário ou fuso.",
      "Dias úteis e feriados não são considerados.",
      input.inclusivity === "exclusive" ? "A diferença padrão exclui a contagem inclusiva das duas extremidades." : "A contagem inclusiva considera tanto a data inicial quanto a final.",
    ],
    warnings: [],
  };
}
