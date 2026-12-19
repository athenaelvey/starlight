import { describe, it, expect } from "vitest";
import { formatCents, toCents } from "./money";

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

describe("toCents", () => {
  it("converts a whole-dollar string", () => {
    expect(toCents("12")).toBe(1200);
  });

  it("converts one decimal place", () => {
    expect(toCents("12.5")).toBe(1250);
  });

  it("converts two decimal places", () => {
    expect(toCents("12.50")).toBe(1250);
  });

  it("converts amounts under a dollar", () => {
    expect(toCents("0.07")).toBe(7);
  });

  it("ignores a dollar sign", () => {
    expect(toCents("$12.50")).toBe(1250);
  });

  it("ignores commas", () => {
    expect(toCents("1,200.00")).toBe(120000);
  });

  it("ignores spaces around the amount", () => {
    expect(toCents(" 12.50 ")).toBe(1250);
  });

  it("returns null for more than two decimal places", () => {
    expect(toCents("12.505")).toBeNull();
  });

  it("returns null for an empty string", () => {
    expect(toCents("")).toBeNull();
  });

  it("returns null for letters", () => {
    expect(toCents("abc")).toBeNull();
  });

  it("returns null for a negative amount", () => {
    expect(toCents("-5")).toBeNull();
  });
  it("returns null for a lone decimal point", () => {
    expect(toCents(".")).toBeNull();
  });

  it("returns null for two decimal points", () => {
    expect(toCents("1.2.3")).toBeNull();
  });

  it("handles a leading decimal", () => {
    expect(toCents(".5")).toBe(50);
  });

  it("handles a trailing decimal point", () => {
    expect(toCents("12.")).toBe(1200);
  });
});