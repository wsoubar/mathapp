import { describe, expect, it } from "vitest";
import { calculateDateDifference } from "../../src/calculators/date-difference/calculate";

describe("calculateDateDifference", () => {
  it("counts elapsed calendar days by default", () => {
    expect(calculateDateDifference({ startDate: "2024-01-01", endDate: "2024-01-31" }).days).toBe(30);
  });
  it("includes both endpoints when requested", () => {
    expect(calculateDateDifference({ startDate: "2024-01-01", endDate: "2024-01-31", inclusivity: "inclusive" }).days).toBe(31);
  });
  it("handles a leap day", () => {
    expect(calculateDateDifference({ startDate: "2024-02-28", endDate: "2024-03-01" }).days).toBe(2);
  });
  it("is symmetric if the inputs are reversed", () => {
    expect(calculateDateDifference({ startDate: "2024-03-01", endDate: "2024-02-28" }).days).toBe(2);
  });
  it("counts a same-day inclusive interval as one day", () => {
    expect(calculateDateDifference({ startDate: "2024-06-10", endDate: "2024-06-10", inclusivity: "inclusive" }).days).toBe(1);
  });
  it("rejects impossible civil dates", () => {
    expect(() => calculateDateDifference({ startDate: "2024-02-30", endDate: "2024-03-01" })).toThrow();
  });
});
