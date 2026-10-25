import { format, isValid, parseISO } from "date-fns";
import { z } from "zod";

const civilDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use uma data no formato AAAA-MM-DD.").refine(
  (value) => isValid(parseISO(value)) && format(parseISO(value), "yyyy-MM-dd") === value,
  "Informe uma data civil válida.",
);

export const dateDifferenceSchema = z.object({
  startDate: civilDate,
  endDate: civilDate,
  /** exclusive counts the days elapsed between dates; inclusive includes both endpoints. */
  inclusivity: z.enum(["exclusive", "inclusive"]).default("exclusive"),
});

export type DateDifferenceInput = z.input<typeof dateDifferenceSchema>;
export type ParsedDateDifferenceInput = z.output<typeof dateDifferenceSchema>;
