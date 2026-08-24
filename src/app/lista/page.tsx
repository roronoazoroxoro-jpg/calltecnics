"use client";

import { useMemo, useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { KITS } from "@/data/kits";
import { getSpecialty } from "@/data/specialties";
import { STORES, storeLabel } from "@/data/stores";
import { useApp } from "@/lib/context";
import { listMessage, whatsappUrl } from "@/lib/whatsapp";

export default function ListaPage() {
  const {
    profile,
    lists,
    activeList,
    setActiveList,
    createList,
    deleteList,
    addItem,
    addItems,
    toggleItem,
    removeItem,
    assignStore,
  } = useApp();
  const [draft, setDraft] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const spec = getSpecialty(profile?.specialty ?? "multirubro");
  const kits = KITS.filter(
    (k) =>
      profile?.specialty === "multirubro" || k.specialty === profile?.specialty,
  );
  const pending = activeList?.items.filter((i) => !i.done) ?? [];
  const storesWithWa = useMemo(
    () => STORES.filter((s) => s.whatsapp),
    [],
  );

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Tu lista a mano</h1>
      <p className="mt-1 text-sm text-[#9aa8b8]">
        Anotá lo que tenés que comprar. Call te lo recuerda y lo podés mandar
        por WhatsApp a la tienda más cercana.
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto ct-scroll pb-1">
        {lists.map((list) => (
          <button
            key={list.id}
            type="button"
            onClick={() => setActiveList(list.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
              list.id === activeList?.id
                ? "bg-[#e8c46e] text-[#071018]"
                : "border border-[var(--line)]"
            }`}
          >
            {list.title}
          </button>
        ))}
      </div>

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          createList(newTitle || `Trabajo ${lists.length + 1}`);
          setNewTitle("");
        }}
      >
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nueva lista: ej. Aire Sra. Pérez"
          className="flex-1 rounded-2xl border border-[var(--line)] bg-[#102033] px-4 py-3 outline-none focus:border-[#e8c46e]"
        />
        <button
          type="submit"
          className="rounded-2xl bg-[#e8c46e] px-4 font-semibold text-[#071018]"
        >
          Crear
        </button>
      </form>

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          addItem(draft);
          setDraft("");
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Agregar repuesto…"
          className="flex-1 rounded-2xl border border-[var(--line)] bg-[#102033] px-4 py-3 outline-none focus:border-[#e8c46e]"
        />
        <button
          type="submit"
          className="grid h-12 w-12 place-items-center rounded-2xl bg-[#5ee0b5] text-[#071018]"
          aria-label="Agregar"
        >
          <Plus size={20} />
        </button>
      </form>

      {kits.length > 0 && (
        <div className="mt-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#e8c46e]">
            Kits rápidos · {spec.short}
          </p>
          <div className="mt-2 flex gap-2 overflow-x-auto ct-scroll pb-1">
            {kits.map((kit) => (
              <button
                key={kit.id}
                type="button"
                onClick={() => addItems(kit.items)}
                className="shrink-0 rounded-2xl border border-[var(--line)] px-3 py-2 text-left text-sm"
              >
                <span className="font-medium">{kit.title}</span>
                <span className="mt-0.5 block text-xs text-[#8b98a8]">
                  {kit.items.length} ítems
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <ul className="mt-5 space-y-2">
        {activeList?.items.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-[var(--line)] bg-[#102033]/80 p-3"
          >
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`mt-0.5 grid h-6 w-6 place-items-center rounded-md ${
                  item.done ? "bg-[#5ee0b5] text-[#071018]" : "border border-[var(--line)]"
                }`}
              >
                {item.done && <Check size={14} />}
              </button>
              <div className="min-w-0 flex-1">
                <p className={item.done ? "text-[#8b98a8] line-through" : ""}>
                  {item.qty > 1 ? `${item.qty}× ` : ""}
                  {item.name}
                </p>
                <select
                  value={item.storeId ?? ""}
                  onChange={(e) =>
                    assignStore(item.id, e.target.value || undefined)
                  }
                  className="mt-2 w-full rounded-xl border border-[var(--line)] bg-[#071018] px-2 py-1.5 text-xs"
                >
                  <option value="">Tienda al llegar (sin asignar)</option>
                  {STORES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {storeLabel(s)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="text-[#ff7a73]"
                aria-label="Borrar"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {activeList && activeList.items.length === 0 && (
        <p className="mt-8 text-center text-sm text-[#9aa8b8]">
          Lista vacía. Sumá un repuesto o un kit para no improvisar en el
          mostrador.
        </p>
      )}

      {pending.length > 0 && (
        <div className="mt-6 rounded-3xl border border-[var(--line)] p-4">
          <p className="font-semibold">Mandar esta lista por WhatsApp</p>
          <div className="mt-3 grid gap-2">
            {storesWithWa.slice(0, 8).map((store) => (
              <a
                key={store.id}
                href={whatsappUrl(
                  store.whatsapp!,
                  listMessage(
                    profile?.name ?? "Técnico",
                    spec.label,
                    store,
                    pending,
                  ),
                )}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-[#25d366]/30 px-3 py-2 text-sm text-[#5ee0b5]"
              >
                {storeLabel(store)}
              </a>
            ))}
          </div>
        </div>
      )}

      {lists.length > 1 && activeList && (
        <button
          type="button"
          onClick={() => deleteList(activeList.id)}
          className="mt-6 text-sm text-[#ff7a73]"
        >
          Eliminar lista actual
        </button>
      )}
    </AppShell>
  );
}
