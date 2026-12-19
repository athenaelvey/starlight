const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatCents(cents: number): string {
  return usd.format(cents / 100);
}

export function toCents(input: string): number | null {
  const cleaned = input.trim().replace(/[$,]/g, "");

  if(!(/^\d+(\.\d{1,2})?$/.test(cleaned))){
    return null;
  }

  const parts = cleaned.split(".");
  const dollars = parts[0];           
  const centsPart = parts[1] ?? ""; 
  const paddedCents = centsPart.padEnd(2, "0");
  
  return Number(dollars) * 100 + Number(paddedCents);
}