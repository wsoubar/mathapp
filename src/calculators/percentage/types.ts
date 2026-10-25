import type { PercentageInput } from "./schema";

export type PercentageResult = {
  operation: PercentageInput["operation"];
  value: string;
  unit: "valor" | "percentual";
  formula: string;
  steps: string[];
  assumptions: string[];
  warnings: string[];
};
