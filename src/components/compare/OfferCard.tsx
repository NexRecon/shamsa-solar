"use client";

import { useState } from "react";
import { CheckCircle2, Pencil, Trash2, XCircle } from "lucide-react";
import type { StoredOffer } from "@/lib/storage";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-divider py-2.5 last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value ?? "—"}</span>
    </div>
  );
}

export function OfferCard({
  offer,
  demo = false,
  onEdit,
  onDelete,
}: {
  offer: StoredOffer;
  demo?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <div
      className={cn(
        "rounded-2xl border bg-background p-5",
        demo ? "border-dashed border-border opacity-80" : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          {demo && (
            <span className="mb-1.5 inline-block rounded-full bg-background-alt px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
              بيانات توضيحية
            </span>
          )}
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {offer.supplierName || "مورّد بدون اسم"}
          </h3>
        </div>
        {!demo && !confirmingDelete && (
          <div className="flex shrink-0 gap-1">
            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                aria-label="تعديل العرض"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-background-alt hover:text-accent-text"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                aria-label="حذف العرض"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-background-alt hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {confirmingDelete && (
        <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-destructive/40 bg-destructive/5 p-3">
          <span className="text-sm font-medium text-foreground">تأكيد حذف هذا العرض؟</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onDelete}
              className="cursor-pointer rounded-lg bg-destructive px-3 py-1.5 text-sm font-semibold text-on-destructive hover:opacity-90"
            >
              نعم، احذف
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="cursor-pointer rounded-lg border-2 border-border px-3 py-1.5 text-sm font-semibold text-foreground hover:bg-background-alt"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {offer.price != null && (
        <p className="ltr-nums mt-2 font-heading text-2xl font-bold text-foreground">
          {formatNumber(offer.price, 0)} <span className="text-base font-medium text-accent-text">{offer.currency}</span>
        </p>
      )}

      <div className="mt-3">
        <Row label="تاريخ العرض" value={offer.offerDate ? <span className="ltr-nums">{offer.offerDate}</span> : undefined} />
        <Row label="قدرة الألواح" value={offer.panelPowerKWp != null ? <span className="ltr-nums">{formatNumber(offer.panelPowerKWp)} kWp</span> : undefined} />
        <Row label="سعة البطارية" value={offer.batteryCapacityKWh != null ? <span className="ltr-nums">{formatNumber(offer.batteryCapacityKWh)} kWh</span> : undefined} />
        <Row label="نوع البطارية" value={offer.batteryType || undefined} />
        <Row label="مواصفات العاكس" value={offer.inverterSpecs || undefined} />
        <Row label="الضمان" value={offer.warrantyYears != null ? <span className="ltr-nums">{offer.warrantyYears} سنة</span> : undefined} />
        <Row
          label="التركيب"
          value={
            offer.installationIncluded ? (
              <span className="inline-flex items-center gap-1 text-success-text">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> مشمول
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <XCircle className="h-4 w-4" aria-hidden="true" /> غير مشمول
              </span>
            )
          }
        />
      </div>

      {offer.notes && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{offer.notes}</p>}
    </div>
  );
}
