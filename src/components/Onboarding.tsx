"use client";

import { useState } from "react";
import { SPECIALTIES } from "@/data/specialties";
import { Wordmark } from "@/components/Logo";
import { useApp } from "@/lib/context";
import type { SpecialtyId } from "@/lib/types";

export function Onboarding() {
  const { completeOnboarding } = useApp();
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState<SpecialtyId | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <div className="mx-auto min-h-dvh max-w-lg px-5 pb-10 pt-8">
      <Wordmark />
      <p className="mt-8 text-sm tracking-[0.18em] text-[#e8c46e] uppercase">
        Asistente digital para técnicos
      </p>
      <h1 className="mt-2 text-3xl font-semibold leading-tight text-[#f6f1e6]">
        {step === 1
          ? "Hola. Soy Call, tu mano en Posadas."
          : "¿En qué rubro laburás?"}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#9aa8b8]">
        {step === 1
          ? "Te armo el mapa de casas de repuesto, tu lista para no llegar con las manos vacías, y el WhatsApp directo a la tienda."
          : "Según tu oficio te muestro primero las casas que te sirven, las que tienen web y las que solo tienen mostrador."}
      </p>

      {step === 1 ? (
        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
        >
          <label className="block text-sm text-[#c9d3de]">
            ¿Cómo te decimos?
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Lucas, el técnico"
              className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[#102033] px-4 py-3.5 text-[#f6f1e6] outline-none placeholder:text-[#6f7d8c] focus:border-[#e8c46e]"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-2xl bg-[#e8c46e] py-3.5 text-base font-semibold text-[#071018]"
          >
            Seguir
          </button>
        </form>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            const active = specialty === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSpecialty(item.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#e8c46e] bg-[#e8c46e]/12"
                    : "border-[var(--line)] bg-[#102033]/80"
                }`}
              >
                <Icon className="text-[#e8c46e]" size={22} />
                <p className="mt-3 font-semibold">{item.label}</p>
                <p className="mt-1 text-sm text-[#9aa8b8]">{item.blurb}</p>
              </button>
            );
          })}
          <button
            type="button"
            disabled={!specialty}
            onClick={() => specialty && completeOnboarding(name, specialty)}
            className="sm:col-span-2 mt-2 w-full rounded-2xl bg-[#e8c46e] py-3.5 text-base font-semibold text-[#071018] disabled:opacity-40"
          >
            Entrar a CallTecnics
          </button>
        </div>
      )}
    </div>
  );
}
