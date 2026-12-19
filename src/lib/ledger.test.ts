import { describe, it, expect } from "vitest";
import { ledgerEntryFor } from "./ledger";

describe("ledgerEntryFor", () => {
  it("lowers checking for an expense", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "CHECKING", amountCents: 1250 }),
    ).toEqual({ kind: "EXPENSE", amountCents: -1250 });
  });

  it("lowers savings for an expense", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "SAVINGS", amountCents: 500 }),
    ).toEqual({ kind: "EXPENSE", amountCents: -500 });
  });

  it("raises checking for income", () => {
    expect(
      ledgerEntryFor({ categoryType: "INCOME", accountType: "CHECKING", amountCents: 150000 }),
    ).toEqual({ kind: "INCOME", amountCents: 150000 });
  });

  it("raises savings for income", () => {
    expect(
      ledgerEntryFor({ categoryType: "INCOME", accountType: "SAVINGS", amountCents: 2000 }),
    ).toEqual({ kind: "INCOME", amountCents: 2000 });
  });

  it("raises the amount owed for a credit card expense", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "CREDIT_CARD", amountCents: 4999 }),
    ).toEqual({ kind: "EXPENSE", amountCents: 4999 });
  });

  it("returns null for income on a credit card", () => {
    expect(
      ledgerEntryFor({ categoryType: "INCOME", accountType: "CREDIT_CARD", amountCents: 1000 }),
    ).toBeNull();
  });

  it("returns null for a zero amount", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "CHECKING", amountCents: 0 }),
    ).toBeNull();
  });

  it("returns null for a negative amount", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "CHECKING", amountCents: -100 }),
    ).toBeNull();
  });

  it("returns null for a fractional amount", () => {
    expect(
      ledgerEntryFor({ categoryType: "EXPENSE", accountType: "CHECKING", amountCents: 12.5 }),
    ).toBeNull();
  });
});