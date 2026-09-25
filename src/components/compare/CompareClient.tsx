"use client";

import { useEffect, useMemo, useState } from "react";
import { Info } from "lucide-react";
import { loadOffers, saveOffers, type StoredOffer } from "@/lib/storage";
import { OfferCard } from "./OfferCard";
import { OfferForm, type OfferDraft } from "./OfferForm";

const DEMO_OFFER: StoredOffer = {
  id: "demo",
  supplierName: "مورّد تجريبي",
  price: 1800,
  currency: "$",
  offerDate: "2026-06-01",
  panelPowerKWp: 5,
  batteryCapacityKWh: 5,
  batteryType: "ليثيوم LiFePO4",
  inverterSpecs: "هجين 5kW مع MPPT",
  warrantyYears: 5,
  installationIncluded: true,
  notes: "مثال لشكل العرض بعد إضافته — هذه ليست بيانات حقيقية.",
  createdAt: "",
};

type SortBy = "newest" | "price-asc";

export function CompareClient() {
  const [hydrated, setHydrated] = useState(false);
  const [offers, setOffers] = useState<StoredOffer[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>("newest");

  useEffect(() => {
    // Reading localStorage during render would desync server/client HTML on first paint,
    // so the real list is loaded post-mount and the empty/skeleton state covers the gap.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOffers(loadOffers());
    setHydrated(true);
  }, []);

  const sortedOffers = useMemo(() => {
    const copy = [...offers];
    if (sortBy === "price-asc") {
      copy.sort((a, b) => {
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return a.price - b.price;
      });
    } else {
      copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return copy;
  }, [offers, sortBy]);

  function persist(next: StoredOffer[]) {
    setOffers(next);
    saveOffers(next);
  }

  function handleAdd(draft: OfferDraft) {
    const offer: StoredOffer = { ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    persist([offer, ...offers]);
  }

  function handleUpdate(draft: OfferDraft) {
    if (!editingId) return;
    persist(offers.map((o) => (o.id === editingId ? { ...o, ...draft } : o)));
    setEditingId(null);
  }

  function handleDelete(id: string) {
    persist(offers.filter((o) => o.id !== id));
    if (editingId === id) setEditingId(null);
  }

  const editingOffer = editingId ? offers.find((o) => o.id === editingId) : undefined;

  return (
    <div className="space-y-10">
      <div className="flex items-start gap-3 rounded-2xl border border-secondary/30 bg-background-alt p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-muted-foreground">
          تُحفظ هذه المقارنة في متصفحك فقط (localStorage) ولا تصل إلينا. إذا مسحت بيانات المتصفح أو
          فتحت الصفحة من جهاز آخر، ستفقد العروض المحفوظة هنا.
        </p>
      </div>

      <div>
        <h2 className="font-heading text-xl font-semibold text-foreground">
          {editingOffer ? "تعديل العرض" : "أضف عرضًا"}
        </h2>
        <div className="mt-4">
          <OfferForm
            key={editingId ?? "new"}
            initial={editingOffer}
            onSubmit={editingOffer ? handleUpdate : handleAdd}
            onCancel={editingOffer ? () => setEditingId(null) : undefined}
          />
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-foreground">
            العروض{hydrated && offers.length > 0 ? ` (${offers.length})` : ""}
          </h2>
          {hydrated && offers.length > 1 && (
            <div className="flex items-center gap-2">
              <label htmlFor="sort-by" className="text-sm text-muted-foreground">
                ترتيب حسب
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              >
                <option value="newest">الأحدث أولًا</option>
                <option value="price-asc">الأقل سعرًا أولًا</option>
              </select>
            </div>
          )}
        </div>

        {!hydrated ? (
          <div aria-hidden="true" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="h-64 animate-pulse rounded-2xl bg-background-alt" />
            <div className="h-64 animate-pulse rounded-2xl bg-background-alt" />
          </div>
        ) : offers.length === 0 ? (
          <div className="mt-6">
            <p className="mb-4 text-sm text-muted-foreground">
              ما أضفت أي عرض بعد. هيك رح يبدو شكل المقارنة بعد إضافة أول عرض:
            </p>
            <div className="max-w-sm">
              <OfferCard offer={DEMO_OFFER} demo />
            </div>
          </div>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortedOffers.map((offer) => (
              <li key={offer.id}>
                <OfferCard offer={offer} onEdit={() => setEditingId(offer.id)} onDelete={() => handleDelete(offer.id)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
