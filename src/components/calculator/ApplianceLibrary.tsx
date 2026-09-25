"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { APPLIANCE_DEFAULTS } from "@/data/appliances";
import { cn } from "@/lib/cn";

export function ApplianceLibrary({
  addedTemplateIds,
  onAddDefault,
  onAddCustom,
}: {
  addedTemplateIds: Set<string>;
  onAddDefault: (templateId: string) => void;
  onAddCustom: (input: { name: string; powerW: number; hoursPerDay: number }) => void;
}) {
  const [customOpen, setCustomOpen] = useState(false);
  const [name, setName] = useState("");
  const [powerW, setPowerW] = useState(100);
  const [hoursPerDay, setHoursPerDay] = useState(1);
  const formId = useId();

  function submitCustom() {
    if (!name.trim() || powerW <= 0 || hoursPerDay <= 0) return;
    onAddCustom({ name: name.trim(), powerW, hoursPerDay });
    setName("");
    setPowerW(100);
    setHoursPerDay(1);
    setCustomOpen(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {APPLIANCE_DEFAULTS.map((item) => {
          const added = addedTemplateIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              disabled={added}
              onClick={() => onAddDefault(item.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-default",
                added
                  ? "border-border bg-background-alt text-muted-foreground"
                  : "border-border bg-background text-foreground hover:border-accent-text hover:text-accent-text",
              )}
            >
              {!added && <Plus className="h-4 w-4" aria-hidden="true" />}
              {item.name}
              {added && <span className="ltr-nums text-accent-text">✓</span>}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setCustomOpen((v) => !v)}
          aria-expanded={customOpen}
          aria-controls={formId}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-dashed border-border px-4 py-2.5 text-sm font-medium text-accent-text hover:border-accent-text"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          جهاز آخر
        </button>
      </div>

      {customOpen && (
        <div id={formId} className="mt-4 rounded-2xl border border-border bg-background p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end">
            <div>
              <label htmlFor={`${formId}-name`} className="text-sm font-medium text-muted-foreground">
                اسم الجهاز
              </label>
              <input
                id={`${formId}-name`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: خلاط كهربائي"
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-power`} className="text-sm font-medium text-muted-foreground">
                القدرة (واط)
              </label>
              <input
                id={`${formId}-power`}
                type="number"
                inputMode="decimal"
                min={0}
                value={powerW}
                onChange={(e) => setPowerW(e.target.valueAsNumber || 0)}
                className="ltr-nums mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-hours`} className="text-sm font-medium text-muted-foreground">
                ساعات/يوم
              </label>
              <input
                id={`${formId}-hours`}
                type="number"
                inputMode="decimal"
                min={0}
                max={24}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(e.target.valueAsNumber || 0)}
                className="ltr-nums mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground"
              />
            </div>
            <button
              type="button"
              onClick={submitCustom}
              className="h-[46px] cursor-pointer rounded-lg bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover"
            >
              إضافة
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
