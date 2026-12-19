const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatCents(cents: number): string {
  return usd.format(cents / 100);
}

export function toCents(input: string): number | null {
  const cleaned = input.trim().replace(/[$,]/g, "");
  const match = /^(\d*)(?:\.(\d{0,2}))?$/.exec(cleaned);
  if (!match) return null;

  const dollarsText = match[1];
  const centsText = match[2] ?? "";
  if (dollarsText === "" && centsText === "") return null;

  const dollars = dollarsText === "" ? 0 : Number(dollarsText);
  const cents = Number(centsText.padEnd(2, "0"));
  return dollars * 100 + cents;
}