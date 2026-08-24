"use client";

import { SPECIALTIES } from "@/data/specialties";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/lib/context";
import { notify } from "@/lib/notifications";
import type { SpecialtyId } from "@/lib/types";

export default function AjustesPage() {
  const { profile, updateProfile, requestPush, activeList } = useApp();
  const pending = activeList?.items.filter((i) => !i.done).length ?? 0;

  if (!profile) return null;

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Ajustes del técnico</h1>
      <p className="mt-1 text-sm text-[#9aa8b8]">
        CallTecnics guarda todo en este teléfono. Cambiá el rubro cuando pases
        de un oficio a otro.
      </p>

      <label className="mt-5 block text-sm">
        Nombre
        <input
          value={profile.name}
          onChange={(e) => updateProfile({ name: e.target.value })}
          className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[#102033] px-4 py-3 outline-none focus:border-[#e8c46e]"
        />
      </label>

      <p className="mt-5 text-sm">Rubro técnico</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {SPECIALTIES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => updateProfile({ specialty: s.id as SpecialtyId })}
            className={`rounded-2xl border px-4 py-3 text-left ${
              profile.specialty === s.id
                ? "border-[#e8c46e] bg-[#e8c46e]/12"
                : "border-[var(--line)]"
            }`}
          >
            <span className="font-medium">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-[var(--line)] p-4">
        <p className="font-semibold">Recordatorio de lista</p>
        <p className="mt-1 text-sm text-[#9aa8b8]">
          Todos los días, a esta hora, si hay ítems pendientes te avisamos:
          “¿llevás tu lista a mano?”
        </p>
        <div className="mt-3 flex gap-2">
          <input
            type="number"
            min={0}
            max={23}
            value={profile.reminderHour}
            onChange={(e) =>
              updateProfile({ reminderHour: Number(e.target.value) })
            }
            className="w-24 rounded-2xl border border-[var(--line)] bg-[#102033] px-3 py-2"
          />
          <input
            type="number"
            min={0}
            max={59}
            value={profile.reminderMinute}
            onChange={(e) =>
              updateProfile({ reminderMinute: Number(e.target.value) })
            }
            className="w-24 rounded-2xl border border-[var(--line)] bg-[#102033] px-3 py-2"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void requestPush()}
            className="rounded-2xl bg-[#e8c46e] px-4 py-2 font-semibold text-[#071018]"
          >
            {profile.notifications ? "Avisos activos" : "Activar push"}
          </button>
          <button
            type="button"
            onClick={() =>
              void notify(
                "¿Llevás tu lista a mano?",
                pending
                  ? `Tenés ${pending} repuesto${pending === 1 ? "" : "s"} pendiente${pending === 1 ? "" : "s"} en CallTecnics.`
                  : "Tu lista está vacía. Cargala antes de salir a la tienda.",
                "test",
              )
            }
            className="rounded-2xl border border-[var(--line)] px-4 py-2"
          >
            Probar notificación
          </button>
        </div>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-[#6f7d8c]">
        CallTecnics es un asistente para técnicos de Posadas, Misiones. Los
        horarios y teléfonos de las casas de repuesto pueden cambiar: confirmá
        siempre en el local. Instalá la app en el celular (Agregar a pantalla
        de inicio) para usarla como herramienta de bolsillo.
      </p>
    </AppShell>
  );
}
