import { describe, expect, it } from "vitest";
import { calculatePercentage } from "../../src/calculators/percentage/calculate";

describe("calculatePercentage", () => {
  it("calculates a fractional percentage using decimal arithmetic", () => {
    expect(calculatePercentage({ operation: "percent-of", percentage: "12,5", value: "0,1" }).value).toBe("0.0125");
  });
  it("applies increase and decrease", () => {
    expect(calculatePercentage({ operation: "increase", percentage: "10", value: "200" }).value).toBe("220");
    expect(calculatePercentage({ operation: "decrease", percentage: "10", value: "200" }).value).toBe("180");
  });
  it("calculates a negative-base variation correctly", () => {
    expect(calculatePercentage({ operation: "variation", initialValue: "-50", finalValue: "-25" }).value).toBe("-50");
  });
  it("rejects zero initial value for variation", () => {
    expect(() => calculatePercentage({ operation: "variation", initialValue: "0", finalValue: "1" })).toThrow();
  });
  it("preserves a calculation trail and assumptions", () => {
    const result = calculatePercentage({ operation: "percent-of", percentage: "25", value: "80" });
    expect(result.steps).toHaveLength(1);
    expect(result.assumptions.length).toBeGreaterThan(0);
  });
});
