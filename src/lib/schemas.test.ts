import { describe, it, expect } from "vitest";
import { amountSchema, transactionInputSchema } from "./schemas";

describe("amountSchema", () => {
  it("converts a good amount to cents", () => {
    const result = amountSchema.safeParse("12.50");
    expect(result.success).toBe(true);
    if (result.success) expect(result.data).toBe(1250);
  });

  it("rejects text that isn't an amount", () => {
    expect(amountSchema.safeParse("abc").success).toBe(false);
  });

  it("rejects zero", () => {
    expect(amountSchema.safeParse("0").success).toBe(false);
  });
});

describe("transactionInputSchema", () => {
  const validInput = {
    amount: "12.50",
    description: "Groceries",
    date: "2026-12-19",
    categoryId: "3",
    accountId: "1",
  };

  function parseOk(input: unknown) {
    const result = transactionInputSchema.safeParse(input);
    if (!result.success) throw new Error("Expected input to be valid");
    return result.data;
  }

  it("parses valid input and converts the fields", () => {
    const data = parseOk(validInput);
    expect(data.amount).toBe(1250);
    expect(data.description).toBe("Groceries");
    expect(data.date).toEqual(new Date("2026-12-19T00:00:00Z"));
    expect(data.categoryId).toBe(3);
    expect(data.accountId).toBe(1);
  });

  it("trims spaces around the description", () => {
    const data = parseOk({ ...validInput, description: "  Coffee  " });
    expect(data.description).toBe("Coffee");
  });

  it("rejects a blank description", () => {
    const result = transactionInputSchema.safeParse({ ...validInput, description: "   " });
    expect(result.success).toBe(false);
  });

  it("rejects a description over 100 characters", () => {
    const result = transactionInputSchema.safeParse({
      ...validInput,
      description: "a".repeat(101),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid date", () => {
    const result = transactionInputSchema.safeParse({ ...validInput, date: "2026-13-45" });
    expect(result.success).toBe(false);
  });

  it("rejects a date that isn't in YYYY-MM-DD format", () => {
    const result = transactionInputSchema.safeParse({ ...validInput, date: "tomorrow" });
    expect(result.success).toBe(false);
  });

  it("rejects a category id that isn't a positive whole number", () => {
    for (const bad of ["abc", "0", "-1", "1.5"]) {
      const result = transactionInputSchema.safeParse({ ...validInput, categoryId: bad });
      expect(result.success).toBe(false);
    }
  });

    it("rejects a missing account id", () => {
    const withoutAccount: Record<string, unknown> = { ...validInput };
    delete withoutAccount.accountId;
    expect(transactionInputSchema.safeParse(withoutAccount).success).toBe(false);
  });

  it("rejects a zero amount", () => {
    const result = transactionInputSchema.safeParse({ ...validInput, amount: "0" });
    expect(result.success).toBe(false);
  });

  it("drops fields the server controls, like userId", () => {
    const data = parseOk({ ...validInput, userId: 999, roundUpCents: 50 });
    expect(data).not.toHaveProperty("userId");
    expect(data).not.toHaveProperty("roundUpCents");
  });
});