"use client";

import { Info } from "lucide-react";
import { BATTERY_PROFILES, type CalculationResult, type CalculatorAssumptions } from "@/lib/solarCalculator";
import { formatNumber, formatUnit } from "@/lib/format";

function MetricCard({ label, value, unit, hint }: { label: string; value: string; unit: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="ltr-nums mt-1 font-heading text-3xl font-bold text-foreground">
        {value} <span className="text-lg font-semibold text-accent-text">{unit}</span>
      </p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{hint}</p>
    </div>
  );
}

function SizingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <span className="text-muted-foreground">{label}</span>
      <span className="ltr-nums font-semibold text-foreground">{value}</span>
    </div>
  );
}

export function ResultsSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-28 rounded-2xl bg-background-alt" />
        <div className="h-28 rounded-2xl bg-background-alt" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-40 rounded-2xl bg-background-alt" />
        <div className="h-40 rounded-2xl bg-background-alt" />
        <div className="h-40 rounded-2xl bg-background-alt" />
      </div>
    </div>
  );
}

export function ResultsPanel({
  result,
  assumptions,
}: {
  result: CalculationResult;
  assumptions: CalculatorAssumptions;
}) {
  const batteryLabel = BATTERY_PROFILES[assumptions.batteryType].label;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="الطاقة اليومية المطلوبة"
          value={formatNumber(result.dailyEnergyKWh)}
          unit="kWh/يوم"
          hint="كمية الطاقة الكلية التي تستهلكها أجهزتك خلال يوم كامل."
        />
        <MetricCard
          label="القدرة اللحظية القصوى"
          value={formatNumber(result.peakPowerKW)}
          unit="kW"
          hint="مجموع قدرة الأجهزة لو اشتغلت كلها في نفس اللحظة — هذا غير الطاقة اليومية أعلاه."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-background p-5">
          <h3 className="font-heading font-semibold text-foreground">البطارية</h3>
          <div className="mt-2 divide-y divide-divider">
            <SizingRow label="السعة المستفادة" value={formatUnit(result.battery.usableKWh, "kWh")} />
            <SizingRow label="السعة الاسمية المطلوبة" value={formatUnit(result.battery.nameplateKWh, "kWh")} />
            <SizingRow label="النوع المفترض" value={batteryLabel} />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background p-5">
          <h3 className="font-heading font-semibold text-foreground">العاكس (Inverter)</h3>
          <div className="mt-2 divide-y divide-divider">
            <SizingRow label="الحد الأدنى المطلوب" value={formatUnit(result.inverter.minimumKW, "kW")} />
            <SizingRow label="الحجم المقترح" value={formatUnit(result.inverter.recommendedKW, "kW")} />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background p-5">
          <h3 className="font-heading font-semibold text-foreground">الألواح الشمسية</h3>
          <div className="mt-2 divide-y divide-divider">
            <SizingRow label="القدرة الكلية المطلوبة" value={formatUnit(result.pv.requiredKWp, "kWp")} />
            <SizingRow label="عدد الألواح التقريبي" value={`${result.pv.panelCount}`} />
            <SizingRow label="بافتراض قدرة كل لوح" value={formatUnit(result.pv.panelWattage, "Wp")} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-secondary/40 bg-background-alt p-5">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
          <div>
            <p className="font-semibold text-foreground">هذا تقدير أولي فقط، وليس تصميمًا هندسيًا نهائيًا.</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              يجب أن يراجعه فني أو مهندس مختص قبل الشراء أو التركيب — خصوصًا حساب تيارات إقلاع
              الأجهزة ذات المحركات (كالثلاجات والمكيفات والمضخات)، واحتمال تشغيل عدة أجهزة كبيرة في
              الوقت نفسه، وهو ما لا تحسبه هذه الأداة بدقة.
            </p>
          </div>
        </div>
      </div>

      <details className="text-sm text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground">الافتراضات المستخدمة في هذه النتيجة</summary>
        <ul className="ltr-nums mt-3 grid gap-1.5 sm:grid-cols-2">
          <li>أيام استقلالية: {assumptions.autonomyDays}</li>
          <li>نوع البطارية: {batteryLabel}</li>
          <li>ساعات الذروة الشمسية: {assumptions.peakSunHours}</li>
          <li>قدرة اللوح الواحد: {formatUnit(assumptions.panelWattage, "Wp")}</li>
          <li>نسبة الاستفادة بعد الخسائر: {Math.round(assumptions.systemLossFactor * 100)}٪</li>
          <li>هامش أمان العاكس: {Math.round((assumptions.inverterSafetyMargin - 1) * 100)}٪</li>
        </ul>
      </details>
    </div>
  );
}
