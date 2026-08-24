"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  Home,
  MapPinned,
  MessageCircle,
  Store,
} from "lucide-react";

const ITEMS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/mapa", label: "Mapa", icon: MapPinned },
  { href: "/tiendas", label: "Tiendas", icon: Store },
  { href: "/lista", label: "Lista", icon: ClipboardList },
  { href: "/asistente", label: "Call", icon: MessageCircle },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[#071018]/92 px-2 pt-2 backdrop-blur-xl"
      style={{ paddingBottom: "calc(0.55rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? path === "/"
              : path === item.href || path.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] ${
                active ? "text-[#f6e2ad]" : "text-[#8b98a8]"
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl ${
                  active ? "bg-[#e8c46e]/15" : ""
                }`}
              >
                <Icon size={18} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
