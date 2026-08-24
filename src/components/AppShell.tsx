"use client";

import Link from "next/link";
import { Settings } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { Wordmark } from "@/components/Logo";
import { Onboarding } from "@/components/Onboarding";
import { useApp } from "@/lib/context";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { ready, profile } = useApp();

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <div className="text-center">
          <Wordmark />
          <p className="mt-4 text-sm text-[#9aa8b8]">Preparando tu asistente…</p>
        </div>
      </div>
    );
  }

  if (!profile?.onboarded) {
    return <Onboarding />;
  }

  return (
    <div className="mx-auto min-h-dvh max-w-6xl">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--line)] bg-[#071018]/80 px-4 py-3 backdrop-blur-xl md:px-6">
        <Wordmark compact />
        <Link
          href="/ajustes"
          className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--line)] text-[#e8c46e]"
          aria-label="Ajustes"
        >
          <Settings size={18} />
        </Link>
      </header>
      <main className="safe-bottom px-4 pt-4 md:px-6 md:pt-6">{children}</main>
      <BottomNav />
    </div>
  );
}
