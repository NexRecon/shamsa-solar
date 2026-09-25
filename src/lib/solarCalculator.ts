export type BatteryType = "lithium" | "lead-acid";

export interface Appliance {
  id: string;
  name: string;
  /** Rated power per single unit, in Watts. */
  powerW: number;
  quantity: number;
  hoursPerDay: number;
}

export interface BatteryProfile {
  label: string;
  depthOfDischarge: number;
  roundTripEfficiency: number;
}

export const BATTERY_PROFILES: Record<BatteryType, BatteryProfile> = {
  lithium: {
    label: "ليثيوم (LiFePO4)",
    depthOfDischarge: 0.8,
    roundTripEfficiency: 0.95,
  },
  "lead-acid": {
    label: "رصاص حمضي (AGM/Gel)",
    depthOfDischarge: 0.5,
    roundTripEfficiency: 0.85,
  },
};

export interface CalculatorAssumptions {
  /** Days the battery should cover with no sun at all. */
  autonomyDays: number;
  batteryType: BatteryType;
  /** Average daily equivalent full-sun hours at the site. */
  peakSunHours: number;
  /** Rated output of a single PV panel, in Wp. */
  panelWattage: number;
  /** Fraction of generated energy that actually reaches appliances (0-1); the rest is lost to wiring, temperature, dust, and conversion. */
  systemLossFactor: number;
  /** Multiplier applied over peak simultaneous power to size the inverter. */
  inverterSafetyMargin: number;
}

export const DEFAULT_ASSUMPTIONS: CalculatorAssumptions = {
  autonomyDays: 1,
  batteryType: "lithium",
  peakSunHours: 5.2,
  panelWattage: 585,
  systemLossFactor: 0.8,
  inverterSafetyMargin: 1.25,
};

/** Common inverter nameplate sizes available in the market, in kW. */
export const STANDARD_INVERTER_SIZES_KW = [
  0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30,
];

export interface CalculationResult {
  dailyEnergyKWh: number;
  peakPowerKW: number;
  battery: {
    usableKWh: number;
    nameplateKWh: number;
    depthOfDischarge: number;
    roundTripEfficiency: number;
  };
  inverter: {
    minimumKW: number;
    recommendedKW: number;
  };
  pv: {
    requiredKWp: number;
    panelCount: number;
    panelWattage: number;
  };
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function clampNonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Total daily energy consumption — separate from instantaneous power. */
export function calculateDailyEnergyWh(appliances: Appliance[]): number {
  return appliances.reduce(
    (sum, a) =>
      sum +
      clampNonNegative(a.powerW) *
        clampNonNegative(a.quantity) *
        clampNonNegative(a.hoursPerDay),
    0,
  );
}

/**
 * Worst-case simultaneous power draw: the sum of rated power for every selected
 * appliance, regardless of how many hours each runs. This ignores real-world
 * diversity (not everything switches on together) and inrush current spikes on
 * start-up (motors, compressors) — both need a specialist's review, not just this figure.
 */
export function calculatePeakPowerW(appliances: Appliance[]): number {
  return appliances.reduce(
    (sum, a) => sum + clampNonNegative(a.powerW) * clampNonNegative(a.quantity),
    0,
  );
}

export function recommendInverterKW(
  peakPowerKW: number,
  safetyMargin: number,
): { minimumKW: number; recommendedKW: number } {
  const minimumKW = clampNonNegative(peakPowerKW) * clampNonNegative(safetyMargin);
  const nextStandardSize = STANDARD_INVERTER_SIZES_KW.find((size) => size >= minimumKW);
  const recommendedKW =
    nextStandardSize ?? Math.ceil(minimumKW / 5) * 5;
  return { minimumKW: roundTo(minimumKW, 2), recommendedKW };
}

export function calculateSystem(
  appliances: Appliance[],
  assumptions: CalculatorAssumptions = DEFAULT_ASSUMPTIONS,
): CalculationResult {
  const dailyEnergyKWh = calculateDailyEnergyWh(appliances) / 1000;
  const peakPowerKW = calculatePeakPowerW(appliances) / 1000;

  const profile = BATTERY_PROFILES[assumptions.batteryType];
  const usableKWh = dailyEnergyKWh * clampNonNegative(assumptions.autonomyDays);
  const batteryDivisor = profile.depthOfDischarge * profile.roundTripEfficiency;
  const nameplateKWh = batteryDivisor > 0 ? usableKWh / batteryDivisor : 0;

  const { minimumKW, recommendedKW } = recommendInverterKW(
    peakPowerKW,
    assumptions.inverterSafetyMargin,
  );

  const lossFactor = clampNonNegative(assumptions.systemLossFactor);
  const requiredDailyGenerationKWh =
    lossFactor > 0 ? dailyEnergyKWh / lossFactor : dailyEnergyKWh;
  const peakSunHours = clampNonNegative(assumptions.peakSunHours);
  const requiredKWp = peakSunHours > 0 ? requiredDailyGenerationKWh / peakSunHours : 0;
  const panelWattage = clampNonNegative(assumptions.panelWattage);
  const panelCount = panelWattage > 0 ? Math.ceil((requiredKWp * 1000) / panelWattage) : 0;

  return {
    dailyEnergyKWh: roundTo(dailyEnergyKWh, 2),
    peakPowerKW: roundTo(peakPowerKW, 2),
    battery: {
      usableKWh: roundTo(usableKWh, 2),
      nameplateKWh: roundTo(nameplateKWh, 2),
      depthOfDischarge: profile.depthOfDischarge,
      roundTripEfficiency: profile.roundTripEfficiency,
    },
    inverter: { minimumKW, recommendedKW },
    pv: {
      requiredKWp: roundTo(requiredKWp, 2),
      panelCount,
      panelWattage: assumptions.panelWattage,
    },
  };
}
