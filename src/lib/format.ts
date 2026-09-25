// Always renders Western digits (0-9), matching standard Syrian technical/engineering usage
// even inside Arabic text — regardless of the visitor's browser locale.
export function formatNumber(value: number, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits, minimumFractionDigits: 0 }).format(value);
}

export function formatUnit(value: number, unit: string, maximumFractionDigits = 2): string {
  return `${formatNumber(value, maximumFractionDigits)} ${unit}`;
}
