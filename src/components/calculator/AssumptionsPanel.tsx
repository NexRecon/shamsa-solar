"use client";

import { ChevronDown } from "lucide-react";
import { BATTERY_PROFILES, type BatteryType, type CalculatorAssumptions } from "@/lib/solarCalculator";

function Field({
  id,
  label,
  help,
  children,
}: {
  id: string;
  label: string;
  help: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{help}</p>
    </div>
  );
}

const inputClasses =
  "ltr-nums mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground";

export function AssumptionsPanel({
  assumptions,
  onChange,
}: {
  assumptions: CalculatorAssumptions;
  onChange: (patch: Partial<CalculatorAssumptions>) => void;
}) {
  return (
    <details className="group rounded-2xl border border-border bg-background-alt p-4 sm:p-5">
      <summary className="flex cursor-pointer list-none items-center justify-between font-heading text-base font-semibold text-foreground marker:content-none">
        افتراضات متقدمة (اختياري) — كلها قابلة للتعديل
        <ChevronDown className="h-5 w-5 text-accent-text transition-transform duration-200 group-open:rotate-180" />
      </summary>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="autonomy" label="أيام الاستقلالية" help="كم يوم بدك البطارية تغطي احتياجك بدون شمس كافية (أيام غائمة متتالية مثلًا).">
          <input
            id="autonomy"
            type="number"
            min={0.5}
            step={0.5}
            value={assumptions.autonomyDays}
            onChange={(e) => onChange({ autonomyDays: e.target.valueAsNumber || 0 })}
            className={inputClasses}
          />
        </Field>

        <Field id="battery-type" label="نوع البطارية" help={`عمق تفريغ ${Math.round(BATTERY_PROFILES[assumptions.batteryType].depthOfDischarge * 100)}٪ وكفاءة ذهاب وإياب ${Math.round(BATTERY_PROFILES[assumptions.batteryType].roundTripEfficiency * 100)}٪ لهذا النوع.`}>
          <select
            id="battery-type"
            value={assumptions.batteryType}
            onChange={(e) => onChange({ batteryType: e.target.value as BatteryType })}
            className={inputClasses}
          >
            {Object.entries(BATTERY_PROFILES).map(([key, profile]) => (
              <option key={key} value={key}>
                {profile.label}
              </option>
            ))}
          </select>
        </Field>

        <Field id="sun-hours" label="ساعات الذروة الشمسية اليومية" help="متوسط تقديري لمدينتك — راجعه محليًا إن توفرت لديك بيانات أدق.">
          <input
            id="sun-hours"
            type="number"
            min={1}
            max={10}
            step={0.1}
            value={assumptions.peakSunHours}
            onChange={(e) => onChange({ peakSunHours: e.target.valueAsNumber || 0 })}
            className={inputClasses}
          />
        </Field>

        <Field id="panel-wattage" label="قدرة اللوح الواحد (Wp)" help="القدرة الاسمية للوح شمسي واحد تحت ظروف اختبار قياسية.">
          <input
            id="panel-wattage"
            type="number"
            min={50}
            step={5}
            value={assumptions.panelWattage}
            onChange={(e) => onChange({ panelWattage: e.target.valueAsNumber || 0 })}
            className={inputClasses}
          />
        </Field>

        <Field id="loss-factor" label="نسبة الطاقة المستفادة بعد الخسائر (٪)" help="يشمل خسائر الأسلاك والحرارة والغبار وتحويل التيار. كلما قلّت النسبة زادت الألواح المطلوبة.">
          <input
            id="loss-factor"
            type="number"
            min={50}
            max={95}
            step={1}
            value={Math.round(assumptions.systemLossFactor * 100)}
            onChange={(e) => onChange({ systemLossFactor: (e.target.valueAsNumber || 0) / 100 })}
            className={inputClasses}
          />
        </Field>

        <Field id="inverter-margin" label="هامش أمان العاكس (٪)" help="نسبة إضافية فوق القدرة اللحظية القصوى لتغطية تفاوت الأحمال.">
          <input
            id="inverter-margin"
            type="number"
            min={0}
            max={100}
            step={5}
            value={Math.round((assumptions.inverterSafetyMargin - 1) * 100)}
            onChange={(e) => onChange({ inverterSafetyMargin: 1 + (e.target.valueAsNumber || 0) / 100 })}
            className={inputClasses}
          />
        </Field>
      </div>
    </details>
  );
}
