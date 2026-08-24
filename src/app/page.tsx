"use client";

import Link from "next/link";
import { Bell, ClipboardList, MapPinned, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { StoreCard } from "@/components/StoreCard";
import { getSpecialty } from "@/data/specialties";
import { storesForSpecialty } from "@/data/stores";
import { useApp } from "@/lib/context";
import { haversineKm } from "@/lib/geo";

export default function HomePage() {
  const { profile, activeList, geo, locate, requestPush } = useApp();
  const spec = getSpecialty(profile?.specialty ?? "multirubro");
  const pending = activeList?.items.filter((i) => !i.done) ?? [];
  const ranked = storesForSpecialty(profile?.specialty ?? "multirubro", {
    map: true,
  })
    .map((store) => ({
      store,
      km: geo ? haversineKm(geo.lat, geo.lng, store.lat, store.lng) : undefined,
    }))
    .sort((a, b) => (a.km ?? 99) - (b.km ?? 99))
    .slice(0, 3);

  return (
    <AppShell>
      <section className="rounded-3xl border border-[var(--line)] bg-[#102033]/70 p-5 md:p-7">
        <p className="text-sm text-[#e8c46e]">
          Hola {profile?.name?.split(" ")[0] || "técnico"} · {spec.short}
        </p>
        <h1 className="mt-1 text-2xl font-semibold leading-tight md:text-3xl">
          Soy Call. ¿Adónde vas a comprar hoy?
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9aa8b8] md:text-base">
          Armá tu lista, te la recuerdo, y cuando estés cerca de la casa de
          repuesto la pedís por WhatsApp. Posadas y Garupá, tienda por tienda.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Link
            href="/lista"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#e8c46e] px-4 py-3 text-sm font-semibold text-[#071018]"
          >
            <Plus size={16} /> Armar lista
          </Link>
          <Link
            href="/mapa"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm"
          >
            <MapPinned size={16} /> Ver mapa
          </Link>
          <button
            type="button"
            onClick={() => void requestPush()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm col-span-2 sm:col-span-1"
          >
            <Bell size={16} /> Activar avisos
          </button>
        </div>
      </section>

      {pending.length > 0 && (
        <Link
          href="/lista"
          className="mt-4 flex items-center gap-3 rounded-3xl border border-[#e8c46e]/35 bg-[#e8c46e]/10 p-4"
        >
          <ClipboardList className="text-[#e8c46e]" />
          <div>
            <p className="font-semibold">Tené tu lista a mano</p>
            <p className="text-sm text-[#c9d3de]">
              {pending.length} ítem{pending.length === 1 ? "" : "s"} pendiente
              {pending.length === 1 ? "" : "s"} en “{activeList?.title}”.
            </p>
          </div>
        </Link>
      )}

      <div className="mt-6 flex items-end justify-between">
        <h2 className="text-lg font-semibold">Más cerca de vos</h2>
        <button type="button" onClick={locate} className="text-sm text-[#5ee0b5]">
          Actualizar ubicación
        </button>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {ranked.map(({ store, km }) => (
          <StoreCard key={store.id} store={store} km={km} />
        ))}
      </div>
    </AppShell>
  );
}
