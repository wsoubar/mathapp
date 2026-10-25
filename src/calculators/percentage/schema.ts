import { z } from "zod";

const decimalInput = z.string().trim().regex(/^-?\d+(?:[.,]\d+)?$/, "Informe um número válido.");

export const percentageSchema = z.discriminatedUnion("operation", [
  z.object({ operation: z.literal("percent-of"), percentage: decimalInput, value: decimalInput }),
  z.object({ operation: z.literal("increase"), percentage: decimalInput, value: decimalInput }),
  z.object({ operation: z.literal("decrease"), percentage: decimalInput, value: decimalInput }),
  z.object({ operation: z.literal("variation"), initialValue: decimalInput, finalValue: decimalInput }),
]).superRefine((input, context) => {
  if (input.operation === "variation" && /^-?0+(?:[.,]0+)?$/.test(input.initialValue.trim())) {
    context.addIssue({ code: "custom", path: ["initialValue"], message: "O valor inicial não pode ser zero para calcular a variação percentual." });
  }
});

export type PercentageInput = z.infer<typeof percentageSchema>;
