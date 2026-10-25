import type { ParsedDateDifferenceInput } from "./schema";

export type DateDifferenceResult = {
  days: number;
  unit: "dias corridos";
  inclusivity: ParsedDateDifferenceInput["inclusivity"];
  formula: string;
  steps: string[];
  assumptions: string[];
  warnings: string[];
};
