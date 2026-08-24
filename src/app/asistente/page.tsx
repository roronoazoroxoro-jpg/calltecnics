"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { KITS } from "@/data/kits";
import { getSpecialty } from "@/data/specialties";
import { storeLabel, storesForSpecialty } from "@/data/stores";
import { useApp } from "@/lib/context";
import { formatKm, haversineKm } from "@/lib/geo";
import { listMessage, whatsappUrl } from "@/lib/whatsapp";

type Msg = { from: "call" | "me"; text: string };

function replyFor(
  text: string,
  ctx: {
    name: string;
    specialty: string;
    pending: number;
    nearest: string;
  },
) {
  const t = text.toLowerCase();
  if (t.includes("lista") || t.includes("anotar") || t.includes("repuesto")) {
    return `Perfecto ${ctx.name}. Abrí Lista, sumá lo que te falta y te la dejo a mano. Si querés, después la mandamos por WhatsApp a la tienda.`;
  }
  if (t.includes("cerca") || t.includes("mapa") || t.includes("donde") || t.includes("dónde")) {
    return `La más cerca para tu rubro ahora mismo es ${ctx.nearest}. En Mapa ves todas las de Posadas y Garupá con pin dorado.`;
  }
  if (t.includes("whatsapp") || t.includes("pedir") || t.includes("wassap") || t.includes("wasap")) {
    return "En la ficha de cada tienda hay un botón verde. Si tu lista tiene ítems, se arma el mensaje solo con lo pendiente.";
  }
  if (t.includes("aviso") || t.includes("notif") || t.includes("record")) {
    return "Activá los avisos en Ajustes. A la hora que elijas te pregunto si llevás la lista, y si estás a menos de 450 m de una casa de repuesto también te aviso.";
  }
  if (t.includes("web") || t.includes("catálogo") || t.includes("catalogo")) {
    return "En Tiendas podés filtrar “Solo con web”. Las que no tienen sitio igual están: te dejo la dirección para ir al mostrador.";
  }
  return `Estoy para eso, ${ctx.name}. ${ctx.pending ? `Tenés ${ctx.pending} ítem${ctx.pending === 1 ? "" : "s"} pendientes.` : "Tu lista está vacía: cargala antes de salir."} Decime si querés el mapa, un kit de ${ctx.specialty} o mandar el pedido por WhatsApp.`;
}

export default function AsistentePage() {
  const { profile, activeList, geo, addItems, requestPush } = useApp();
  const spec = getSpecialty(profile?.specialty ?? "multirubro");
  const pending = activeList?.items.filter((i) => !i.done) ?? [];
  const ranked = storesForSpecialty(profile?.specialty ?? "multirubro", {
    map: true,
  })
    .map((store) => ({
      store,
      km: geo ? haversineKm(geo.lat, geo.lng, store.lat, store.lng) : 99,
    }))
    .sort((a, b) => a.km - b.km);
  const nearest = ranked[0];
  const kits = KITS.filter(
    (k) =>
      profile?.specialty === "multirubro" || k.specialty === profile?.specialty,
  );
  const hello = `Hola ${profile?.name?.split(" ")[0] || "técnico"}. Soy Call, tu asistente en Posadas. Hoy estás en modo ${spec.short}. ${
    pending.length
      ? `Tenés ${pending.length} cosa${pending.length === 1 ? "" : "s"} en la lista: no salgas sin mirarla.`
      : "Armemos la lista antes de ir a la tienda."
  }`;
  const [messages, setMessages] = useState<Msg[]>([
    { from: "call", text: hello },
  ]);
  const [draft, setDraft] = useState("");

  const ctx = useMemo(
    () => ({
      name: profile?.name?.split(" ")[0] || "técnico",
      specialty: spec.short,
      pending: pending.length,
      nearest: nearest
        ? `${storeLabel(nearest.store)}${
            nearest.km < 90 ? ` (${formatKm(nearest.km)})` : ""
          }`
        : "el listado de tiendas",
    }),
    [nearest, pending.length, profile?.name, spec.short],
  );

  function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setDraft("");
    setMessages((prev) => [
      ...prev,
      { from: "me", text: clean },
      { from: "call", text: replyFor(clean, ctx) },
    ]);
  }

  const wa =
    nearest?.store.whatsapp && pending.length
      ? whatsappUrl(
          nearest.store.whatsapp,
          listMessage(
            profile?.name ?? "Técnico",
            spec.label,
            nearest.store,
            pending,
          ),
        )
      : null;

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Call, tu asistente</h1>
      <p className="mt-1 text-sm text-[#9aa8b8]">
        Te oriento a la casa de repuesto, te armo kits y te empujo a llevar la
        lista.
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto ct-scroll pb-1">
        <Chip onClick={() => send("¿Cuál me queda más cerca?")}>Más cerca</Chip>
        <Chip onClick={() => send("Recordame la lista")}>Recordatorio</Chip>
        <Chip onClick={() => send("¿Cómo pido por WhatsApp?")}>WhatsApp</Chip>
        <Chip onClick={() => send("¿Cuáles tienen web?")}>Con web</Chip>
      </div>

      <div className="mt-4 space-y-3 rounded-3xl border border-[var(--line)] bg-[#102033]/70 p-4">
        {messages.map((m, i) => (
          <div
            key={`${m.text}-${i}`}
            className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
              m.from === "call"
                ? "bg-[#071018] text-[#f6f1e6]"
                : "ml-auto bg-[#e8c46e] text-[#071018]"
            }`}
          >
            {m.text}
          </div>
        ))}
        <form
          className="flex gap-2 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribile a Call…"
            className="flex-1 rounded-2xl border border-[var(--line)] bg-[#071018] px-4 py-3 outline-none focus:border-[#e8c46e]"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[#e8c46e] px-4 font-semibold text-[#071018]"
          >
            Enviar
          </button>
        </form>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {nearest && (
          <Link
            href={`/tiendas/${nearest.store.id}`}
            className="rounded-3xl border border-[var(--line)] p-4"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[#e8c46e]">
              Sugerida ahora
            </p>
            <p className="mt-1 font-semibold">{storeLabel(nearest.store)}</p>
            <p className="text-sm text-[#9aa8b8]">{nearest.store.address}</p>
            {nearest.km < 90 && (
              <p className="mt-1 text-sm text-[#5ee0b5]">{formatKm(nearest.km)}</p>
            )}
          </Link>
        )}
        <button
          type="button"
          onClick={() => void requestPush()}
          className="rounded-3xl border border-[var(--line)] p-4 text-left"
        >
          <p className="text-xs uppercase tracking-[0.16em] text-[#e8c46e]">
            Avisos
          </p>
          <p className="mt-1 font-semibold">Activar notificación push</p>
          <p className="text-sm text-[#9aa8b8]">
            Lista a la mañana y aviso si estás llegando a una tienda.
          </p>
        </button>
      </div>

      {kits.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-semibold">Kits para tu rubro</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {kits.map((kit) => (
              <button
                key={kit.id}
                type="button"
                onClick={() => {
                  addItems(kit.items);
                  setMessages((prev) => [
                    ...prev,
                    {
                      from: "call",
                      text: `Listo: cargué “${kit.title}” en tu lista. Revisala y tachá lo que ya tengas en el auto.`,
                    },
                  ]);
                }}
                className="rounded-2xl border border-[var(--line)] px-3 py-2 text-sm"
              >
                + {kit.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          className="mt-5 block rounded-2xl bg-[#25d366] px-4 py-3 text-center font-semibold text-[#071018]"
        >
          Pedir la lista a {nearest?.store.name} por WhatsApp
        </a>
      )}
    </AppShell>
  );
}

function Chip({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1.5 text-sm"
    >
      {children}
    </button>
  );
}
