"use client";

import Link from "next/link";
import { Globe, MapPin, MessageCircle } from "lucide-react";
import { storeLabel } from "@/data/stores";
import { formatKm, mapsSearchUrl } from "@/lib/geo";
import { emptyStoreMessage, whatsappUrl } from "@/lib/whatsapp";
import { useApp } from "@/lib/context";
import { getSpecialty } from "@/data/specialties";
import type { Store } from "@/lib/types";

export function StoreCard({
  store,
  km,
}: {
  store: Store;
  km?: number;
}) {
  const { profile } = useApp();
  const spec = getSpecialty(profile?.specialty ?? "multirubro");
  const wa = store.whatsapp
    ? whatsappUrl(
        store.whatsapp,
        emptyStoreMessage(profile?.name ?? "Técnico", spec.label, store),
      )
    : null;

  return (
    <article className="rounded-3xl border border-[var(--line)] bg-[#102033]/80 p-4 shadow-[var(--shadow)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#e8c46e]">
            {store.city}
            {store.neighborhood ? ` · ${store.neighborhood}` : ""}
          </p>
          <h3 className="mt-1 text-lg font-semibold leading-tight">
            {storeLabel(store)}
          </h3>
          <p className="mt-1 text-sm text-[#9aa8b8]">{store.address}</p>
        </div>
        <div className="text-right text-xs text-[#5ee0b5]">
          {typeof km === "number" ? formatKm(km) : store.hasWeb ? "Con web" : "Mostrador"}
        </div>
      </div>
      <p className="mt-3 text-sm text-[#c9d3de]">{store.sells.slice(0, 3).join(" · ")}</p>
      <p className="mt-1 text-xs text-[#8b98a8]">{store.hours}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={`/tiendas/${store.id}`}
          className="rounded-xl bg-[#e8c46e] px-3 py-2 text-sm font-semibold text-[#071018]"
        >
          Ver ficha
        </Link>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#5ee0b5]/40 px-3 py-2 text-sm text-[#5ee0b5]"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
        )}
        <a
          href={mapsSearchUrl(store.lat, store.lng)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] px-3 py-2 text-sm text-[#c9d3de]"
        >
          <MapPin size={15} /> Cómo llegar
        </a>
        {store.website && (
          <a
            href={store.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] px-3 py-2 text-sm text-[#c9d3de]"
          >
            <Globe size={15} /> Web
          </a>
        )}
      </div>
    </article>
  );
}
