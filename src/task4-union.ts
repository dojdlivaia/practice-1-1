export type Currency = "RUB" | "USD" | "EUR";

export function convert(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount;
  const rates = { RUB: 1, USD: 90, EUR: 100 };
  return amount * rates[from] / rates[to];
}

export function formatCurrency(amount: number, currency: Currency): string {
  return `${amount} ${currency}`;
}
