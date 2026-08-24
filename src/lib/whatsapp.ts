import { storeLabel } from "@/data/stores";
import type { ListItem, Store } from "@/lib/types";

export function whatsappUrl(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function listMessage(
  techName: string,
  specialtyLabel: string,
  store: Store,
  items: ListItem[],
) {
  const pending = items.filter((item) => !item.done);
  const lines = pending.map(
    (item) =>
      `• ${item.qty > 1 ? `${item.qty}x ` : ""}${item.name}${item.note ? ` (${item.note})` : ""}`,
  );
  return [
    `Hola ${storeLabel(store)}, soy ${techName || "un técnico"} (${specialtyLabel}).`,
    "Les escribo desde CallTecnics para consultar stock / reservar:",
    "",
    lines.length ? lines.join("\n") : "• (te paso el detalle ahora)",
    "",
    "¿Tienen disponibilidad? Gracias.",
  ].join("\n");
}

export function emptyStoreMessage(
  techName: string,
  specialtyLabel: string,
  store: Store,
) {
  return `Hola ${storeLabel(store)}, soy ${techName || "un técnico"} (${specialtyLabel}). Les escribo desde CallTecnics para consultar un repuesto. ¿Me ayudan con stock y precio?`;
}
