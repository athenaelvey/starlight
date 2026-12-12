import { describe, it, expect } from "vitest";
import { budgetState } from "./budget";

describe("budgetState", () => {
  it("is under when well below the limit", () => {
    expect(budgetState(5000, 10000)).toBe("under");
  });

  it("is under with no spending", () => {
    expect(budgetState(0, 10000)).toBe("under");
  });

  it("is still under just below 80%", () => {
    expect(budgetState(7999, 10000)).toBe("under");
  });

  it("is near at exactly 80%", () => {
    expect(budgetState(8000, 10000)).toBe("near");
  });

  it("is near at exactly 100%", () => {
    expect(budgetState(10000, 10000)).toBe("near");
  });

  it("is over one cent past the limit", () => {
    expect(budgetState(10001, 10000)).toBe("over");
  });

  it("treats any spending as over when the budget is zero", () => {
    expect(budgetState(1, 0)).toBe("over");
  });

  it("is under when both spending and budget are zero", () => {
    expect(budgetState(0, 0)).toBe("under");
  });

  it("treats a negative budget like a zero budget", () => {
    expect(budgetState(500, -100)).toBe("over");
  });
});