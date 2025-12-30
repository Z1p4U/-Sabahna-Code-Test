export function safeNumber(v: unknown, fallback = 0): number {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string") {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }
  return fallback;
}

export function pickFirst<T>(obj: any, keys: string[], fallback: T): T {
  for (const k of keys) {
    if (
      obj &&
      Object.prototype.hasOwnProperty.call(obj, k) &&
      obj[k] !== undefined &&
      obj[k] !== null
    ) {
      return obj[k] as T;
    }
  }
  return fallback;
}

export function normalizeUpper(s: string): string {
  return (s ?? "").toString().trim().toUpperCase();
}

export function formatNumber(n: number): string {
  return Number(n ?? 0).toLocaleString();
}
