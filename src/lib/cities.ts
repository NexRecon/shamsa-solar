export interface City {
  id: string;
  name: string;
  /** Default average daily equivalent full-sun hours used to pre-fill the calculator. */
  peakSunHours: number;
}

// Damascus is the only city for this first version. Add more cities here as they're
// supported — every place that uses a city (calculator, quote form) reads from this list.
export const CITIES: City[] = [{ id: "damascus", name: "دمشق", peakSunHours: 5.2 }];

export const DEFAULT_CITY_ID = CITIES[0].id;
