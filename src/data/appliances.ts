export interface ApplianceDefault {
  id: string;
  name: string;
  /** Typical rated power for one unit, in Watts — approximate, always editable in the UI. */
  powerW: number;
  defaultHoursPerDay: number;
}

export const APPLIANCE_DEFAULTS: ApplianceDefault[] = [
  { id: "fridge", name: "ثلاجة", powerW: 150, defaultHoursPerDay: 24 },
  { id: "freezer", name: "فريزر", powerW: 200, defaultHoursPerDay: 24 },
  { id: "led-light", name: "إضاءة LED (لمبة واحدة)", powerW: 10, defaultHoursPerDay: 6 },
  { id: "fan", name: "مروحة", powerW: 60, defaultHoursPerDay: 6 },
  { id: "ac-split-1hp", name: "مكيف سبليت (١ حصان)", powerW: 900, defaultHoursPerDay: 4 },
  { id: "ac-split-1-5hp", name: "مكيف سبليت (١.٥ حصان)", powerW: 1300, defaultHoursPerDay: 4 },
  { id: "tv", name: "تلفاز", powerW: 100, defaultHoursPerDay: 4 },
  { id: "laptop", name: "لابتوب", powerW: 65, defaultHoursPerDay: 4 },
  { id: "desktop-pc", name: "كمبيوتر مكتبي", powerW: 200, defaultHoursPerDay: 4 },
  { id: "router", name: "راوتر إنترنت", powerW: 15, defaultHoursPerDay: 24 },
  { id: "phone-charger", name: "شاحن جوال", powerW: 10, defaultHoursPerDay: 2 },
  { id: "washing-machine", name: "غسالة", powerW: 500, defaultHoursPerDay: 1 },
  { id: "water-pump", name: "مضخة مياه", powerW: 750, defaultHoursPerDay: 1 },
];

export const CUSTOM_APPLIANCE_TEMPLATE: ApplianceDefault = {
  id: "custom",
  name: "",
  powerW: 100,
  defaultHoursPerDay: 1,
};
