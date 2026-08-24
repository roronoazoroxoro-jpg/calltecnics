"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { StoreMap } from "@/components/StoreMap";
import { getSpecialty } from "@/data/specialties";
import { storesForSpecialty } from "@/data/stores";
import { useApp } from "@/lib/context";
import type { SpecialtyId } from "@/lib/types";
import { SPECIALTIES } from "@/data/specialties";

export default function MapaPage() {
  const { profile, geo, locate } = useApp();
  const [filter, setFilter] = useState<SpecialtyId | "all">(
    profile?.specialty ?? "all",
  );
  const stores = useMemo(() => {
    if (filter === "all") return storesForSpecialty("multirubro", { map: true });
    return storesForSpecialty(filter, { map: true });
  }, [filter]);
  const spec = getSpecialty(profile?.specialty ?? "multirubro");

  return (
    <AppShell>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Mapa de técnicos</h1>
          <p className="mt-1 text-sm text-[#9aa8b8]">
            Casas de repuesto en Posadas y Garupá · filtro actual: {spec.short}
          </p>
        </div>
        <button
          type="button"
          onClick={locate}
          className="rounded-2xl border border-[var(--line)] px-4 py-2 text-sm text-[#5ee0b5]"
        >
          Centrar en mi ubicación
        </button>
      </div>
      <div className="mb-4 flex gap-2 overflow-x-auto ct-scroll pb-1">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>
          Todas
        </Chip>
        {SPECIALTIES.map((s) => (
          <Chip
            key={s.id}
            active={filter === s.id}
            onClick={() => setFilter(s.id)}
          >
            {s.short}
          </Chip>
        ))}
      </div>
      <StoreMap stores={stores} geo={geo} />
      <p className="mt-3 text-xs text-[#8b98a8]">
        {stores.length} locales en el mapa. El pin verde sos vos; el dorado es
        la tienda. Tocá un pin para abrir la ficha y pedir por WhatsApp.
      </p>
    </AppShell>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
        active ? "bg-[#e8c46e] text-[#071018]" : "border border-[var(--line)]"
      }`}
    >
      {children}
    </button>
  );
}
