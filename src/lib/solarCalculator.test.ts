import { describe, expect, it } from "vitest";
import {
  type Appliance,
  calculateDailyEnergyWh,
  calculatePeakPowerW,
  calculateSystem,
  DEFAULT_ASSUMPTIONS,
  recommendInverterKW,
} from "./solarCalculator";

function appliance(overrides: Partial<Appliance>): Appliance {
  return {
    id: "test",
    name: "جهاز",
    powerW: 100,
    quantity: 1,
    hoursPerDay: 1,
    ...overrides,
  };
}

describe("calculateDailyEnergyWh", () => {
  it("sums power x quantity x hours across appliances", () => {
    const wh = calculateDailyEnergyWh([
      appliance({ powerW: 150, quantity: 1, hoursPerDay: 24 }), // fridge: 3600
      appliance({ powerW: 10, quantity: 5, hoursPerDay: 6 }), // LEDs: 300
      appliance({ powerW: 60, quantity: 1, hoursPerDay: 5 }), // fan: 300
      appliance({ powerW: 100, quantity: 1, hoursPerDay: 4 }), // TV: 400
    ]);
    expect(wh).toBe(4600);
  });

  it("returns 0 for an empty appliance list", () => {
    expect(calculateDailyEnergyWh([])).toBe(0);
  });

  it("ignores negative power/quantity/hours instead of subtracting", () => {
    const wh = calculateDailyEnergyWh([appliance({ powerW: -100, quantity: -2, hoursPerDay: 5 })]);
    expect(wh).toBe(0);
  });
});

describe("calculatePeakPowerW", () => {
  it("sums rated power x quantity, ignoring hours entirely", () => {
    const lowHours = appliance({ powerW: 100, quantity: 1, hoursPerDay: 1 });
    const highHours = appliance({ powerW: 100, quantity: 1, hoursPerDay: 10 });
    expect(calculatePeakPowerW([lowHours])).toBe(calculatePeakPowerW([highHours]));
  });

  it("keeps energy and power as genuinely different figures for the same appliance", () => {
    const a = appliance({ powerW: 100, quantity: 1, hoursPerDay: 10 });
    expect(calculatePeakPowerW([a])).toBe(100);
    expect(calculateDailyEnergyWh([a])).toBe(1000);
  });
});

describe("recommendInverterKW", () => {
  it("rounds the raw minimum up to the next standard inverter size", () => {
    expect(recommendInverterKW(2, 1.25)).toEqual({ minimumKW: 2.5, recommendedKW: 2.5 });
    expect(recommendInverterKW(4.1, 1).recommendedKW).toBe(5);
  });

  it("falls back to a 5kW-rounded step above the largest standard size", () => {
    expect(recommendInverterKW(40, 1).recommendedKW).toBe(40);
    expect(recommendInverterKW(31, 1).recommendedKW).toBe(35);
  });

  it("never recommends a negative or zero inverter for zero load", () => {
    expect(recommendInverterKW(0, 1.25)).toEqual({ minimumKW: 0, recommendedKW: 0.5 });
  });
});

describe("calculateSystem", () => {
  it("matches a hand-verified realistic household scenario (lithium battery)", () => {
    const result = calculateSystem(
      [
        appliance({ id: "fridge", powerW: 150, quantity: 1, hoursPerDay: 24 }),
        appliance({ id: "led", powerW: 10, quantity: 5, hoursPerDay: 6 }),
        appliance({ id: "fan", powerW: 60, quantity: 1, hoursPerDay: 5 }),
        appliance({ id: "tv", powerW: 100, quantity: 1, hoursPerDay: 4 }),
      ],
      DEFAULT_ASSUMPTIONS,
    );

    expect(result.dailyEnergyKWh).toBe(4.6);
    expect(result.peakPowerKW).toBe(0.36);

    expect(result.battery.usableKWh).toBe(4.6);
    expect(result.battery.nameplateKWh).toBe(6.05); // 4.6 / (0.8 * 0.95)

    expect(result.inverter.minimumKW).toBe(0.45); // 0.36 * 1.25
    expect(result.inverter.recommendedKW).toBe(0.5);

    expect(result.pv.requiredKWp).toBe(1.11); // (4.6 / 0.8) / 5.2
    expect(result.pv.panelCount).toBe(2); // ceil(1105.77 / 585)
  });

  it("sizes a bigger lead-acid battery than a lithium one for the same load (lower DoD and efficiency)", () => {
    const appliances = [appliance({ powerW: 1000, quantity: 1, hoursPerDay: 2 })]; // 2 kWh/day
    const lithium = calculateSystem(appliances, { ...DEFAULT_ASSUMPTIONS, batteryType: "lithium", autonomyDays: 2 });
    const leadAcid = calculateSystem(appliances, { ...DEFAULT_ASSUMPTIONS, batteryType: "lead-acid", autonomyDays: 2 });

    expect(lithium.battery.usableKWh).toBe(4);
    expect(leadAcid.battery.usableKWh).toBe(4);
    expect(leadAcid.battery.nameplateKWh).toBe(9.41); // 4 / (0.5 * 0.85)
    expect(leadAcid.battery.nameplateKWh).toBeGreaterThan(lithium.battery.nameplateKWh);
  });

  it("returns an all-zero, non-crashing result for an empty appliance list", () => {
    const result = calculateSystem([], DEFAULT_ASSUMPTIONS);
    expect(result.dailyEnergyKWh).toBe(0);
    expect(result.peakPowerKW).toBe(0);
    expect(result.battery.usableKWh).toBe(0);
    expect(result.pv.requiredKWp).toBe(0);
    expect(result.pv.panelCount).toBe(0);
  });

  it("scales required PV size down as system losses are reduced (higher loss factor = fewer losses)", () => {
    const appliances = [appliance({ powerW: 1000, quantity: 1, hoursPerDay: 5 })];
    const lossy = calculateSystem(appliances, { ...DEFAULT_ASSUMPTIONS, systemLossFactor: 0.6 });
    const efficient = calculateSystem(appliances, { ...DEFAULT_ASSUMPTIONS, systemLossFactor: 0.9 });
    expect(efficient.pv.requiredKWp).toBeLessThan(lossy.pv.requiredKWp);
  });
});
