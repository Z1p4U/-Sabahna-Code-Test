export type ApiSaleRow = {
  countryCode: string;
  countryName: string;
  cityCode: string;
  cityName: string;
  cardinalDirectionsCode: string;
  cardinalDirectionsName: string;
  customerCode: string;
  customerName: string;
  totalGrossAmount: number;
  totalDiscountAmount: number;
  totalTaxAmount: number;
  totalNetAmount: number;
};

export type Totals = {
  gross: number;
  discount: number;
  tax: number;
  net: number;
};

export type NormalizedSale = {
  id: string;
  country: string;
  countryName?: string;
  city: string;
  cityName?: string;
  region: string;
  customer: string;
  gross: number;
  discount: number;
  tax: number;
  net: number;
  raw: ApiSaleRow;
};
