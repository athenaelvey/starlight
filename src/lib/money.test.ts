import { describe, it, expect } from "vitest";
import { formatCents } from "./money";

describe("formatCents", () => {
  it("formats whole dollars with two decimals", () => {
    expect(formatCents(1250)).toBe("$12.50");
  });

  it("formats zero", () => {
    expect(formatCents(0)).toBe("$0.00");
  });

  it("formats amounts under a dollar", () => {
    expect(formatCents(5)).toBe("$0.05");
  });

  it("adds thousands separators", () => {
    expect(formatCents(123456)).toBe("$1,234.56");
  });
});