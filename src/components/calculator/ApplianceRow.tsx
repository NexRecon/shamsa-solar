"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { formatUnit } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ApplianceRowState, RowErrors } from "./types";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-destructive">
      {message}
    </p>
  );
}

export function ApplianceRow({
  row,
  errors,
  onChange,
  onRemove,
}: {
  row: ApplianceRowState;
  errors: RowErrors;
  onChange: (patch: Partial<ApplianceRowState>) => void;
  onRemove: () => void;
}) {
  const dailyWh = Math.max(0, row.powerW) * Math.max(0, row.quantity) * Math.max(0, row.hoursPerDay);
  const powerErrorId = `${row.rowId}-power-error`;
  const quantityErrorId = `${row.rowId}-quantity-error`;
  const hoursErrorId = `${row.rowId}-hours-error`;

  return (
    <li className="rounded-2xl border border-border bg-background p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <input
          value={row.name}
          onChange={(e) => onChange({ name: e.target.value })}
          aria-label="اسم الجهاز"
          className="w-full min-w-0 grow bg-transparent font-heading text-lg font-semibold text-foreground outline-none placeholder:text-muted-foreground focus-visible:rounded"
          placeholder="اسم الجهاز"
        />
        <button
          type="button"
          onClick={onRemove}
          aria-label={`إزالة ${row.name || "الجهاز"}`}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-background-alt hover:text-destructive"
        >
          <Trash2 className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor={`${row.rowId}-power`} className="text-sm font-medium text-muted-foreground">
            القدرة (واط)
          </label>
          <input
            id={`${row.rowId}-power`}
            type="number"
            inputMode="decimal"
            min={0}
            value={row.powerW}
            onChange={(e) => onChange({ powerW: e.target.valueAsNumber || 0 })}
            aria-invalid={Boolean(errors.powerW)}
            aria-describedby={errors.powerW ? powerErrorId : undefined}
            className={cn(
              "ltr-nums mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-foreground",
              errors.powerW ? "border-destructive" : "border-border",
            )}
          />
          <FieldError id={powerErrorId} message={errors.powerW} />
        </div>

        <div>
          <span id={`${row.rowId}-qty-label`} className="text-sm font-medium text-muted-foreground">
            العدد
          </span>
          <div
            className={cn(
              "mt-1 flex items-center justify-between rounded-lg border bg-background",
              errors.quantity ? "border-destructive" : "border-border",
            )}
          >
            <button
              type="button"
              aria-label="إنقاص العدد"
              onClick={() => onChange({ quantity: Math.max(1, row.quantity - 1) })}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-foreground hover:text-accent-text"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              id={`${row.rowId}-quantity`}
              type="number"
              inputMode="numeric"
              min={1}
              aria-labelledby={`${row.rowId}-qty-label`}
              value={row.quantity}
              onChange={(e) => onChange({ quantity: Math.round(e.target.valueAsNumber || 1) })}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? quantityErrorId : undefined}
              className="ltr-nums w-12 border-0 bg-transparent text-center text-foreground outline-none"
            />
            <button
              type="button"
              aria-label="زيادة العدد"
              onClick={() => onChange({ quantity: row.quantity + 1 })}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-foreground hover:text-accent-text"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <FieldError id={quantityErrorId} message={errors.quantity} />
        </div>

        <div>
          <label htmlFor={`${row.rowId}-hours`} className="text-sm font-medium text-muted-foreground">
            ساعات التشغيل يوميًا
          </label>
          <input
            id={`${row.rowId}-hours`}
            type="number"
            inputMode="decimal"
            min={0}
            max={24}
            value={row.hoursPerDay}
            onChange={(e) => onChange({ hoursPerDay: e.target.valueAsNumber || 0 })}
            aria-invalid={Boolean(errors.hoursPerDay)}
            aria-describedby={errors.hoursPerDay ? hoursErrorId : undefined}
            className={cn(
              "ltr-nums mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-foreground",
              errors.hoursPerDay ? "border-destructive" : "border-border",
            )}
          />
          <FieldError id={hoursErrorId} message={errors.hoursPerDay} />
        </div>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        يستهلك هذا الجهاز تقريبًا{" "}
        <strong className="ltr-nums font-semibold text-foreground">{formatUnit(dailyWh / 1000, "kWh")}</strong>{" "}
        يوميًا.
      </p>
    </li>
  );
}
