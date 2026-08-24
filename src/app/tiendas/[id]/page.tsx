"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Globe, MapPin, MessageCircle, Navigation } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { getSpecialty } from "@/data/specialties";
import { getStore, storeLabel, storesForSpecialty } from "@/data/stores";
import { useApp } from "@/lib/context";
import { formatKm, haversineKm, mapsSearchUrl, mapsUrl } from "@/lib/geo";
import {
  emptyStoreMessage,
  listMessage,
  whatsappUrl,
} from "@/lib/whatsapp";

export default function StoreDetailPage() {
  const params = useParams<{ id: string }>();
  const store = getStore(params.id);
  const { profile, activeList, geo, addItem } = useApp();
  const spec = getSpecialty(profile?.specialty ?? "multirubro");

  if (!store) {
    return (
      <AppShell>
        <p>No encontramos esa tienda.</p>
        <Link href="/tiendas" className="mt-3 inline-block text-[#e8c46e]">
          Volver al listado
        </Link>
      </AppShell>
    );
  }

  const km = geo
    ? haversineKm(geo.lat, geo.lng, store.lat, store.lng)
    : undefined;
  const pending = activeList?.items.filter((i) => !i.done) ?? [];
  const waText = pending.length
    ? listMessage(profile?.name ?? "Técnico", spec.label, store, pending)
    : emptyStoreMessage(profile?.name ?? "Técnico", spec.label, store);
  const wa = store.whatsapp ? whatsappUrl(store.whatsapp, waText) : null;
  const nearby = storesForSpecialty(profile?.specialty ?? "multirubro")
    .filter((s) => s.id !== store.id)
    .map((s) => ({
      s,
      d: haversineKm(store.lat, store.lng, s.lat, s.lng),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);

  return (
    <AppShell>
      <p className="text-[11px] uppercase tracking-[0.16em] text-[#e8c46e]">
        {store.city}
        {store.neighborhood ? ` · ${store.neighborhood}` : ""}
      </p>
      <h1 className="mt-1 text-3xl font-semibold leading-tight">
        {storeLabel(store)}
      </h1>
      <p className="mt-2 text-[#c9d3de]">{store.address}</p>
      <p className="mt-1 text-sm text-[#9aa8b8]">{store.hours}</p>
      {typeof km === "number" && (
        <p className="mt-2 text-[#5ee0b5]">A {formatKm(km)} de tu ubicación</p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#25d366] px-4 py-3 text-sm font-semibold text-[#071018]"
          >
            <MessageCircle size={16} />
            {pending.length
              ? `Pedir lista por WhatsApp (${pending.length})`
              : "Escribir por WhatsApp"}
          </a>
        )}
        <a
          href={mapsUrl(store.lat, store.lng)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#e8c46e] px-4 py-3 text-sm font-semibold text-[#071018]"
        >
          <Navigation size={16} /> Cómo llegar
        </a>
        <a
          href={mapsSearchUrl(store.lat, store.lng)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm"
        >
          <MapPin size={16} /> Ver en Maps
        </a>
        {store.website && (
          <a
            href={store.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] px-4 py-3 text-sm"
          >
            <Globe size={16} /> {store.hasWeb ? "Abrir web / catálogo" : "Sitio"}
          </a>
        )}
        {!store.hasWeb && (
          <span className="inline-flex items-center rounded-2xl border border-[var(--line)] px-4 py-3 text-sm text-[#9aa8b8]">
            Sin web · andá con la lista al mostrador
          </span>
        )}
      </div>

      <section className="mt-6 rounded-3xl border border-[var(--line)] bg-[#102033]/80 p-5">
        <h2 className="font-semibold">Qué suelen tener</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {store.sells.map((item) => (
            <li key={item} className="flex items-center justify-between gap-2 rounded-xl bg-[#071018]/60 px-3 py-2 text-sm">
              <span>{item}</span>
              <button
                type="button"
                onClick={() => addItem(item, { storeId: store.id })}
                className="text-[#e8c46e]"
              >
                + lista
              </button>
            </li>
          ))}
        </ul>
        {store.phone && (
          <p className="mt-4 text-sm text-[#9aa8b8]">Tel: {store.phone}</p>
        )}
        {store.email && (
          <p className="text-sm text-[#9aa8b8]">{store.email}</p>
        )}
      </section>

      <h2 className="mt-8 text-lg font-semibold">Otras cerca</h2>
      <div className="mt-3 grid gap-2">
        {nearby.map(({ s, d }) => (
          <Link
            key={s.id}
            href={`/tiendas/${s.id}`}
            className="flex items-center justify-between rounded-2xl border border-[var(--line)] px-4 py-3"
          >
            <span>{storeLabel(s)}</span>
            <span className="text-sm text-[#5ee0b5]">{formatKm(d)}</span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
