"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, PlugZap } from "lucide-react";
import { Button } from "@/components/Button";
import { APPLIANCE_DEFAULTS } from "@/data/appliances";
import { CITIES, DEFAULT_CITY_ID } from "@/lib/cities";
import {
  calculateSystem,
  DEFAULT_ASSUMPTIONS,
  type CalculationResult,
  type CalculatorAssumptions,
} from "@/lib/solarCalculator";
import { ApplianceLibrary } from "./ApplianceLibrary";
import { ApplianceRow } from "./ApplianceRow";
import { AssumptionsPanel } from "./AssumptionsPanel";
import { ResultsPanel, ResultsSkeleton } from "./ResultsPanel";
import { validateRow, type ApplianceRowState } from "./types";

type Status = "idle" | "loading" | "result";
const MINIMUM_LOADING_MS = 550;

export function CalculatorClient() {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [rows, setRows] = useState<ApplianceRowState[]>([]);
  const [assumptions, setAssumptions] = useState<CalculatorAssumptions>(() => ({
    ...DEFAULT_ASSUMPTIONS,
    peakSunHours: CITIES.find((c) => c.id === DEFAULT_CITY_ID)?.peakSunHours ?? DEFAULT_ASSUMPTIONS.peakSunHours,
  }));
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isStale, setIsStale] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const rowErrors = useMemo(() => {
    const map = new Map<string, ReturnType<typeof validateRow>>();
    rows.forEach((r) => map.set(r.rowId, validateRow(r)));
    return map;
  }, [rows]);

  const invalidRows = rows.filter((r) => Object.keys(rowErrors.get(r.rowId) ?? {}).length > 0);
  const showErrorSummary = submitAttempted && (rows.length === 0 || invalidRows.length > 0);

  function markDirty() {
    if (result) setIsStale(true);
  }

  function handleCityChange(nextCityId: string) {
    setCityId(nextCityId);
    const city = CITIES.find((c) => c.id === nextCityId);
    if (city) setAssumptions((prev) => ({ ...prev, peakSunHours: city.peakSunHours }));
    markDirty();
  }

  function addDefaultAppliance(templateId: string) {
    const template = APPLIANCE_DEFAULTS.find((a) => a.id === templateId);
    if (!template) return;
    setRows((prev) => [
      ...prev,
      {
        rowId: crypto.randomUUID(),
        templateId: template.id,
        name: template.name,
        powerW: template.powerW,
        quantity: 1,
        hoursPerDay: template.defaultHoursPerDay,
      },
    ]);
    markDirty();
  }

  function addCustomAppliance(input: { name: string; powerW: number; hoursPerDay: number }) {
    setRows((prev) => [
      ...prev,
      { rowId: crypto.randomUUID(), name: input.name, powerW: input.powerW, quantity: 1, hoursPerDay: input.hoursPerDay },
    ]);
    markDirty();
  }

  function updateRow(rowId: string, patch: Partial<ApplianceRowState>) {
    setRows((prev) => prev.map((r) => (r.rowId === rowId ? { ...r, ...patch } : r)));
    markDirty();
  }

  function removeRow(rowId: string) {
    setRows((prev) => prev.filter((r) => r.rowId !== rowId));
    markDirty();
  }

  function resetAll() {
    setRows([]);
    setResult(null);
    setStatus("idle");
    setIsStale(false);
    setSubmitAttempted(false);
  }

  async function handleCalculate() {
    setSubmitAttempted(true);
    if (rows.length === 0 || invalidRows.length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setStatus("loading");
    const startedAt = Date.now();
    const appliances = rows.map((r) => ({
      id: r.rowId,
      name: r.name,
      powerW: r.powerW,
      quantity: r.quantity,
      hoursPerDay: r.hoursPerDay,
    }));
    const computed = calculateSystem(appliances, assumptions);
    const elapsed = Date.now() - startedAt;
    await new Promise((resolve) => setTimeout(resolve, Math.max(0, MINIMUM_LOADING_MS - elapsed)));
    setResult(computed);
    setIsStale(false);
    setStatus("result");
  }

  const addedTemplateIds = new Set(rows.map((r) => r.templateId).filter((v): v is string => Boolean(v)));

  return (
    <div className="space-y-10">
      <div>
        <label htmlFor="city" className="text-sm font-medium text-muted-foreground">
          المدينة
        </label>
        <select
          id="city"
          value={cityId}
          onChange={(e) => handleCityChange(e.target.value)}
          className="mt-1 block w-full max-w-xs rounded-lg border border-border bg-background px-3 py-2.5 text-foreground sm:w-auto"
        >
          {CITIES.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
        {CITIES.length === 1 && <p className="mt-1 text-xs text-muted-foreground">مدن أخرى قريبًا.</p>}
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-foreground">١. اختر أجهزتك</h2>
          {rows.length > 0 && (
            <button type="button" onClick={resetAll} className="cursor-pointer text-sm font-medium text-accent-text hover:underline">
              مسح الكل والبدء من جديد
            </button>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          القيم الافتراضية للقدرة والساعات تقريبية وقابلة للتعديل — عدّلها لتطابق أجهزتك فعليًا.
        </p>

        <div className="mt-4">
          <ApplianceLibrary
            addedTemplateIds={addedTemplateIds}
            onAddDefault={addDefaultAppliance}
            onAddCustom={addCustomAppliance}
          />
        </div>

        {rows.length === 0 ? (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-border p-10 text-center">
            <PlugZap className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium text-foreground">ما أضفت أي جهاز بعد</p>
            <p className="mt-1 text-sm text-muted-foreground">اختر من القائمة أعلاه لتبدأ حساب احتياجك.</p>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {rows.map((row) => (
              <ApplianceRow
                key={row.rowId}
                row={row}
                errors={rowErrors.get(row.rowId) ?? {}}
                onChange={(patch) => updateRow(row.rowId, patch)}
                onRemove={() => removeRow(row.rowId)}
              />
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2 className="font-heading text-xl font-semibold text-foreground">٢. راجع الافتراضات</h2>
        <div className="mt-4">
          <AssumptionsPanel assumptions={assumptions} onChange={(patch) => { setAssumptions((prev) => ({ ...prev, ...patch })); markDirty(); }} />
        </div>
      </div>

      <div>
        {showErrorSummary && (
          <div
            ref={errorSummaryRef}
            role="alert"
            tabIndex={-1}
            className="mb-4 rounded-2xl border border-destructive/40 bg-destructive/5 p-5"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
              <div>
                <p className="font-semibold text-foreground">في مشكلة لازم تنحل قبل الحساب</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {rows.length === 0 && <li className="text-muted-foreground">أضف جهازًا واحدًا على الأقل من القائمة فوق.</li>}
                  {invalidRows.map((row) => {
                    const errors = rowErrors.get(row.rowId) ?? {};
                    return Object.entries(errors).map(([field, message]) => (
                      <li key={`${row.rowId}-${field}`}>
                        <a href={`#${row.rowId}-${field}`} className="text-accent-text underline hover:no-underline">
                          {row.name || "جهاز بلا اسم"}: {message}
                        </a>
                      </li>
                    ));
                  })}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg" onClick={handleCalculate} disabled={status === "loading"}>
            {status === "loading" ? "جارٍ الحساب…" : "احسب احتياجك"}
          </Button>
          {isStale && status === "result" && (
            <p className="text-sm text-accent-text">غيّرت المدخلات — النتيجة تحت لم تتحدّث بعد.</p>
          )}
        </div>
      </div>

      <div aria-live="polite" aria-busy={status === "loading"}>
        {status === "loading" && <ResultsSkeleton />}
        {status === "result" && result && <ResultsPanel result={result} assumptions={assumptions} />}
      </div>
    </div>
  );
}
