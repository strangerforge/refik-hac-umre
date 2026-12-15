import type { CurrencyCode, ExpenseItem } from '../types/app';

export type ExchangeRatesToTry = Record<CurrencyCode, number>;

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  ratesToTry: ExchangeRatesToTry
): number {
  const inTry = amount * (ratesToTry[from] || 1);
  const targetRate = ratesToTry[to] || 1;
  return Number((inTry / targetRate).toFixed(2));
}

export function calculateTripBudget(
  items: ExpenseItem[],
  travelers: number,
  targetCurrency: CurrencyCode,
  ratesToTry: ExchangeRatesToTry
): { total: number; perPerson: number; officialFees: number } {
  const count = Math.max(1, travelers);
  let totalTry = 0;
  let officialTry = 0;

  for (const item of items) {
    const valTry = item.amount * (ratesToTry[item.currency] || 1);
    totalTry += valTry;
    if (item.category === 'official') officialTry += valTry;
  }

  const divisor = ratesToTry[targetCurrency] || 1;
  const total = Number((totalTry / divisor).toFixed(2));
  const perPerson = Number((total / count).toFixed(2));
  const officialFees = Number((officialTry / divisor).toFixed(2));

  return { total, perPerson, officialFees };
}
