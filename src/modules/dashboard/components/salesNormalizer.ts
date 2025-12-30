import type { ApiSaleRow, NormalizedSale } from "@/constants/config";

const upper = (v: unknown) =>
  String(v ?? "")
    .trim()
    .toUpperCase();
const str = (v: unknown) => String(v ?? "").trim();
const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export function normalizeSaleRow(raw: ApiSaleRow): NormalizedSale {
  const country = upper(raw.countryCode);
  const city = upper(raw.cityCode);

  const region = upper(raw.cardinalDirectionsName);

  const customer = str(raw.customerName || raw.customerCode);

  const gross = num(raw.totalGrossAmount);
  const discount = num(raw.totalDiscountAmount);
  const tax = num(raw.totalTaxAmount);
  const net = num(raw.totalNetAmount);

  const id = `${country}:${city}:${region}:${raw.customerCode}`;

  return {
    id,
    country,
    countryName: str(raw.countryName),
    city,
    cityName: str(raw.cityName),
    region,
    customer,
    gross,
    discount,
    tax,
    net,
    raw,
  };
}
