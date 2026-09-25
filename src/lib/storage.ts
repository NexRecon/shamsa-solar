export interface StoredOffer {
  id: string;
  supplierName: string;
  price: number | null;
  currency: string;
  offerDate: string | null;
  panelPowerKWp: number | null;
  batteryCapacityKWh: number | null;
  batteryType: string;
  inverterSpecs: string;
  warrantyYears: number | null;
  installationIncluded: boolean;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = "shamsa:offers:v1";

export function loadOffers(): StoredOffer[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredOffer[]) : [];
  } catch {
    return [];
  }
}

export function saveOffers(offers: StoredOffer[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
  } catch {
    // localStorage may be unavailable (private browsing, full quota); the list still
    // works for the rest of this page session, it just won't persist after reload.
  }
}
