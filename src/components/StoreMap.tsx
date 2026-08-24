"use client";

import dynamic from "next/dynamic";
import type { Store } from "@/lib/types";

const Inner = dynamic(() => import("@/components/StoreMapInner"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[62vh] min-h-[420px] place-items-center rounded-3xl border border-[var(--line)] bg-[#102033]/80 text-sm text-[#9aa8b8] md:h-[70vh]">
      Cargando mapa de Posadas…
    </div>
  ),
});

export function StoreMap({
  stores,
  geo,
}: {
  stores: Store[];
  geo: { lat: number; lng: number } | null;
}) {
  return <Inner stores={stores} geo={geo} />;
}
