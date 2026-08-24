"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StoreCard } from "@/components/StoreCard";
import { SPECIALTIES } from "@/data/specialties";
import { STORES, storesForSpecialty } from "@/data/stores";
import { useApp } from "@/lib/context";
import { haversineKm } from "@/lib/geo";
import type { SpecialtyId } from "@/lib/types";

export default function TiendasPage() {
  const { profile, geo } = useApp();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<SpecialtyId | "all">(
    profile?.specialty ?? "all",
  );
  const [webOnly, setWebOnly] = useState(false);

  const rows = useMemo(() => {
    const base =
      filter === "all" ? STORES : storesForSpecialty(filter);
    return base
      .filter((s) => (webOnly ? s.hasWeb : true))
      .filter((s) => {
        const blob = `${s.name} ${s.branch ?? ""} ${s.address} ${s.sells.join(" ")}`.toLowerCase();
        return blob.includes(q.trim().toLowerCase());
      })
      .map((store) => ({
        store,
        km: geo ? haversineKm(geo.lat, geo.lng, store.lat, store.lng) : undefined,
      }))
      .sort((a, b) => (a.km ?? 99) - (b.km ?? 99));
  }, [filter, geo, q, webOnly]);

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Casas de repuesto</h1>
      <p className="mt-1 text-sm text-[#9aa8b8]">
        {STORES.length} locales relevados en Posadas y Garupá. Las que tienen
        web aparecen marcadas; las demás, con dirección para ir al mostrador.
      </p>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar: gases, notebook, térmica, lavarropas…"
        className="mt-4 w-full rounded-2xl border border-[var(--line)] bg-[#102033] px-4 py-3 outline-none placeholder:text-[#6f7d8c] focus:border-[#e8c46e]"
      />
      <div className="mt-3 flex gap-2 overflow-x-auto ct-scroll pb-1">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${filter === "all" ? "bg-[#e8c46e] text-[#071018]" : "border border-[var(--line)]"}`}
        >
          Todas
        </button>
        {SPECIALTIES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setFilter(s.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${filter === s.id ? "bg-[#e8c46e] text-[#071018]" : "border border-[var(--line)]"}`}
          >
            {s.short}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setWebOnly((v) => !v)}
          className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${webOnly ? "bg-[#5ee0b5] text-[#071018]" : "border border-[var(--line)]"}`}
        >
          Solo con web
        </button>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {rows.map(({ store, km }) => (
          <StoreCard key={store.id} store={store} km={km} />
        ))}
      </div>
      {rows.length === 0 && (
        <p className="mt-8 text-center text-sm text-[#9aa8b8]">
          Nada con ese filtro. Probá otra palabra o sacá “solo con web”.
        </p>
      )}
    </AppShell>
  );
}
