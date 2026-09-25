"use client";

import { useId, useState } from "react";
import type { StoredOffer } from "@/lib/storage";

export type OfferDraft = Omit<StoredOffer, "id" | "createdAt">;

const EMPTY_DRAFT: OfferDraft = {
  supplierName: "",
  price: null,
  currency: "$",
  offerDate: null,
  panelPowerKWp: null,
  batteryCapacityKWh: null,
  batteryType: "",
  inverterSpecs: "",
  warrantyYears: null,
  installationIncluded: false,
  notes: "",
};

const inputClasses = "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground";
const numInputClasses = `ltr-nums ${inputClasses}`;

export function OfferForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: OfferDraft;
  onSubmit: (draft: OfferDraft) => void;
  onCancel?: () => void;
}) {
  const [draft, setDraft] = useState<OfferDraft>(initial ?? EMPTY_DRAFT);
  const [nameError, setNameError] = useState<string | null>(null);
  const formId = useId();

  function patch(fields: Partial<OfferDraft>) {
    setDraft((prev) => ({ ...prev, ...fields }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.supplierName.trim()) {
      setNameError("اكتب اسم المورّد أو صفه بشكل مختصر (مثال: مورّد من مشروع دمر).");
      return;
    }
    onSubmit({ ...draft, supplierName: draft.supplierName.trim() });
    if (!initial) setDraft(EMPTY_DRAFT);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-background p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-supplier`} className="text-sm font-medium text-foreground">
            اسم المورّد أو وصف مختصر له
          </label>
          <input
            id={`${formId}-supplier`}
            value={draft.supplierName}
            onChange={(e) => {
              patch({ supplierName: e.target.value });
              setNameError(null);
            }}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? `${formId}-supplier-error` : undefined}
            placeholder="مثال: محل كهرباء في ركن الدين"
            className={inputClasses}
          />
          {nameError && (
            <p id={`${formId}-supplier-error`} role="alert" className="mt-1 text-sm text-destructive">
              {nameError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formId}-price`} className="text-sm font-medium text-foreground">
            السعر
          </label>
          <input
            id={`${formId}-price`}
            type="number"
            inputMode="decimal"
            min={0}
            value={draft.price ?? ""}
            onChange={(e) => patch({ price: e.target.value === "" ? null : e.target.valueAsNumber })}
            className={numInputClasses}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-currency`} className="text-sm font-medium text-foreground">
            العملة
          </label>
          <select
            id={`${formId}-currency`}
            value={draft.currency}
            onChange={(e) => patch({ currency: e.target.value })}
            className={inputClasses}
          >
            <option value="$">دولار أمريكي ($)</option>
            <option value="ل.س">ليرة سورية (ل.س)</option>
            <option value="أخرى">أخرى</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-date`} className="text-sm font-medium text-foreground">
            تاريخ العرض
          </label>
          <input
            id={`${formId}-date`}
            type="date"
            value={draft.offerDate ?? ""}
            onChange={(e) => patch({ offerDate: e.target.value || null })}
            className={numInputClasses}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-warranty`} className="text-sm font-medium text-foreground">
            الضمان (سنوات)
          </label>
          <input
            id={`${formId}-warranty`}
            type="number"
            inputMode="decimal"
            min={0}
            value={draft.warrantyYears ?? ""}
            onChange={(e) => patch({ warrantyYears: e.target.value === "" ? null : e.target.valueAsNumber })}
            className={numInputClasses}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-panel`} className="text-sm font-medium text-foreground">
            قدرة الألواح (kWp)
          </label>
          <input
            id={`${formId}-panel`}
            type="number"
            inputMode="decimal"
            min={0}
            value={draft.panelPowerKWp ?? ""}
            onChange={(e) => patch({ panelPowerKWp: e.target.value === "" ? null : e.target.valueAsNumber })}
            className={numInputClasses}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-battery-capacity`} className="text-sm font-medium text-foreground">
            سعة البطارية (kWh)
          </label>
          <input
            id={`${formId}-battery-capacity`}
            type="number"
            inputMode="decimal"
            min={0}
            value={draft.batteryCapacityKWh ?? ""}
            onChange={(e) => patch({ batteryCapacityKWh: e.target.value === "" ? null : e.target.valueAsNumber })}
            className={numInputClasses}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-battery-type`} className="text-sm font-medium text-foreground">
            نوع البطارية
          </label>
          <input
            id={`${formId}-battery-type`}
            value={draft.batteryType}
            onChange={(e) => patch({ batteryType: e.target.value })}
            placeholder="مثال: ليثيوم LiFePO4"
            className={inputClasses}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-inverter`} className="text-sm font-medium text-foreground">
            مواصفات العاكس
          </label>
          <input
            id={`${formId}-inverter`}
            value={draft.inverterSpecs}
            onChange={(e) => patch({ inverterSpecs: e.target.value })}
            placeholder="مثال: هجين 5kW مع MPPT"
            className={inputClasses}
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 sm:col-span-2">
          <input
            type="checkbox"
            checked={draft.installationIncluded}
            onChange={(e) => patch({ installationIncluded: e.target.checked })}
            className="h-5 w-5 rounded border-border accent-accent"
          />
          <span className="text-sm font-medium text-foreground">التركيب مشمول بالسعر</span>
        </label>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-notes`} className="text-sm font-medium text-foreground">
            ملاحظات
          </label>
          <textarea
            id={`${formId}-notes`}
            value={draft.notes}
            onChange={(e) => patch({ notes: e.target.value })}
            rows={3}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button type="submit" className="cursor-pointer rounded-xl bg-accent px-6 py-2.5 font-semibold text-on-accent hover:bg-accent-hover">
          {initial ? "حفظ التعديل" : "إضافة العرض"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl border-2 border-border px-6 py-2.5 font-semibold text-foreground hover:bg-background-alt">
            إلغاء
          </button>
        )}
      </div>
    </form>
  );
}
