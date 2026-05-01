const COMPACT_KZT = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const FULL_NUMBER = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const ONE_DECIMAL = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
});

const TWO_DECIMAL = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export function formatKZT(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (Math.abs(value) >= 1_000_000) {
    return `${ONE_DECIMAL.format(value / 1_000_000)}M ₸`;
  }
  if (Math.abs(value) >= 1_000) {
    return `${ONE_DECIMAL.format(value / 1_000)}K ₸`;
  }
  return `${FULL_NUMBER.format(value)} ₸`;
}

export function formatKZTFull(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return `${FULL_NUMBER.format(value)} ₸`;
}

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return FULL_NUMBER.format(value);
}

export function formatCompact(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return COMPACT_KZT.format(value);
}

export function formatPricePerM2(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (Math.abs(value) >= 1_000_000) return `${ONE_DECIMAL.format(value / 1_000_000)}M ₸/m²`;
  if (Math.abs(value) >= 1_000) return `${FULL_NUMBER.format(value / 1_000)}K ₸/m²`;
  return `${FULL_NUMBER.format(value)} ₸/m²`;
}

export function formatArea(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return `${ONE_DECIMAL.format(value)} m²`;
}

export function formatDecimal(value: number | null | undefined, digits = 2): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return digits === 1 ? ONE_DECIMAL.format(value) : TWO_DECIMAL.format(value);
}

export function shortDistrict(name: string): string {
  return name.replace(/\s*р-н\s*$/i, "");
}
