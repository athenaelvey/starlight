export type CategoryType = "INCOME" | "EXPENSE";
export type AccountType = "CHECKING" | "SAVINGS" | "CREDIT_CARD";

export type LedgerInput = {
  categoryType: CategoryType;
  accountType: AccountType;
  amountCents: number;
};

export type LedgerEntry = {
  kind: "EXPENSE" | "INCOME";
  amountCents: number;
};

export function ledgerEntryFor(input: LedgerInput): LedgerEntry | null {
  const { categoryType, accountType, amountCents } = input;

  if (!Number.isInteger(amountCents) || amountCents <= 0) return null;

  if (accountType === "CREDIT_CARD") {
    if (categoryType === "INCOME") return null;
    return { kind: "EXPENSE", amountCents };
  }

  if (categoryType === "EXPENSE") {
    return { kind: "EXPENSE", amountCents: -amountCents };
  }
  return { kind: "INCOME", amountCents };
}