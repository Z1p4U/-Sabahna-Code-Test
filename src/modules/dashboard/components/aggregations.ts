import type { NormalizedSale, Totals } from "@/constants/config";

export const ZERO_TOTALS: Totals = { gross: 0, discount: 0, tax: 0, net: 0 };

export function totalsOf(rows: NormalizedSale[]): Totals {
  return rows.reduce<Totals>(
    (acc, r) => ({
      gross: acc.gross + (r.gross || 0),
      discount: acc.discount + (r.discount || 0),
      tax: acc.tax + (r.tax || 0),
      net: acc.net + (r.net || 0),
    }),
    { ...ZERO_TOTALS }
  );
}

export function groupTotals(
  rows: NormalizedSale[],
  getKey: (r: NormalizedSale) => string
): Record<string, Totals> {
  const map: Record<string, Totals> = {};
  for (const r of rows) {
    const key = getKey(r) || "UNKNOWN";
    if (!map[key]) map[key] = { ...ZERO_TOTALS };
    map[key].gross += r.gross || 0;
    map[key].discount += r.discount || 0;
    map[key].tax += r.tax || 0;
    map[key].net += r.net || 0;
  }
  return map;
}
