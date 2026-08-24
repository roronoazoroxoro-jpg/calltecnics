import type { ListItem, ShoppingList, TechnicianProfile } from "@/lib/types";

const PROFILE = "calltecnics.profile";
const LISTS = "calltecnics.lists";
const ACTIVE = "calltecnics.activeList";
const LAST_REMINDER = "calltecnics.lastReminder";
const LAST_NEAR = "calltecnics.lastNear";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getProfile(): TechnicianProfile | null {
    return read<TechnicianProfile | null>(PROFILE, null);
  },
  setProfile(profile: TechnicianProfile) {
    write(PROFILE, profile);
  },
  getLists(): ShoppingList[] {
    return read<ShoppingList[]>(LISTS, []);
  },
  setLists(lists: ShoppingList[]) {
    write(LISTS, lists);
  },
  getActiveId(): string | null {
    return read<string | null>(ACTIVE, null);
  },
  setActiveId(id: string | null) {
    write(ACTIVE, id);
  },
  getLastReminder(): string | null {
    return localStorage.getItem(LAST_REMINDER);
  },
  setLastReminder(day: string) {
    localStorage.setItem(LAST_REMINDER, day);
  },
  getLastNear(storeId: string): number {
    const map = read<Record<string, number>>(LAST_NEAR, {});
    return map[storeId] ?? 0;
  },
  setLastNear(storeId: string, ts: number) {
    const map = read<Record<string, number>>(LAST_NEAR, {});
    map[storeId] = ts;
    write(LAST_NEAR, map);
  },
};

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function newItem(name: string, extra?: Partial<ListItem>): ListItem {
  return {
    id: uid(),
    name: name.trim(),
    qty: extra?.qty ?? 1,
    note: extra?.note,
    done: false,
    storeId: extra?.storeId,
    createdAt: Date.now(),
  };
}

export function newList(title: string): ShoppingList {
  return {
    id: uid(),
    title: title.trim() || "Lista de hoy",
    items: [],
    createdAt: Date.now(),
  };
}
