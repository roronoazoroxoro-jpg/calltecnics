"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { STORES } from "@/data/stores";
import { haversineKm } from "@/lib/geo";
import {
  enableNotifications,
  isReminderHour,
  notify,
  todayKey,
} from "@/lib/notifications";
import { newItem, newList, storage } from "@/lib/storage";
import type {
  ListItem,
  ShoppingList,
  SpecialtyId,
  TechnicianProfile,
} from "@/lib/types";

type Geo = { lat: number; lng: number } | null;

type AppState = {
  ready: boolean;
  profile: TechnicianProfile | null;
  lists: ShoppingList[];
  activeList: ShoppingList | null;
  geo: Geo;
  geoError: string | null;
  completeOnboarding: (name: string, specialty: SpecialtyId) => Promise<void>;
  updateProfile: (patch: Partial<TechnicianProfile>) => void;
  setActiveList: (id: string) => void;
  createList: (title: string) => void;
  renameList: (id: string, title: string) => void;
  deleteList: (id: string) => void;
  addItem: (name: string, extra?: Partial<ListItem>) => void;
  addItems: (names: string[]) => void;
  toggleItem: (id: string) => void;
  removeItem: (id: string) => void;
  assignStore: (itemId: string, storeId?: string) => void;
  locate: () => void;
  requestPush: () => Promise<boolean>;
};

const Ctx = createContext<AppState | null>(null);

const defaultProfile = (
  name: string,
  specialty: SpecialtyId,
): TechnicianProfile => ({
  name,
  specialty,
  reminderHour: 7,
  reminderMinute: 30,
  notifications: false,
  onboarded: true,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<TechnicianProfile | null>(null);
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [geo, setGeo] = useState<Geo>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    const saved = storage.getProfile();
    const savedLists = storage.getLists();
    let nextLists = savedLists;
    if (nextLists.length === 0) {
      const first = newList("Lista de hoy");
      nextLists = [first];
      storage.setLists(nextLists);
      storage.setActiveId(first.id);
    }
    setProfile(saved);
    setLists(nextLists);
    setActiveId(storage.getActiveId() ?? nextLists[0]?.id ?? null);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    storage.setLists(lists);
  }, [lists, ready]);

  useEffect(() => {
    if (!ready) return;
    storage.setActiveId(activeId);
  }, [activeId, ready]);

  const persistProfile = useCallback((next: TechnicianProfile) => {
    setProfile(next);
    storage.setProfile(next);
  }, []);

  const locate = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoError("Tu navegador no comparte ubicación.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoError(null);
      },
      () => setGeoError("No pudimos leer tu ubicación. Activala para el mapa."),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
    );
  }, []);

  useEffect(() => {
    if (!ready) return;
    locate();
  }, [ready, locate]);

  const requestPush = useCallback(async () => {
    const ok = await enableNotifications();
    if (profile) persistProfile({ ...profile, notifications: ok });
    if (ok) {
      await notify(
        "CallTecnics está con vos",
        "Te vamos a recordar la lista antes de salir a la tienda.",
        "welcome",
      );
    }
    return ok;
  }, [persistProfile, profile]);

  useEffect(() => {
    if (!profile?.notifications || !profile.onboarded) return;
    const pending = lists.flatMap((l) => l.items).filter((i) => !i.done).length;
    if (!pending) return;
    if (!isReminderHour(profile.reminderHour, profile.reminderMinute)) return;
    if (storage.getLastReminder() === todayKey()) return;
    storage.setLastReminder(todayKey());
    void notify(
      "¿Llevás tu lista a mano?",
      `Tenés ${pending} repuesto${pending === 1 ? "" : "s"} pendiente${pending === 1 ? "" : "s"}. Abrí CallTecnics antes de ir a la tienda.`,
      "daily-list",
    );
  }, [lists, profile]);

  useEffect(() => {
    if (!geo || !profile?.notifications) return;
    const pending = lists.flatMap((l) => l.items).filter((i) => !i.done);
    if (!pending.length) return;
    const near = STORES.map((store) => ({
      store,
      km: haversineKm(geo.lat, geo.lng, store.lat, store.lng),
    }))
      .filter((x) => x.km <= 0.45)
      .sort((a, b) => a.km - b.km)[0];
    if (!near) return;
    const last = storage.getLastNear(near.store.id);
    if (Date.now() - last < 1000 * 60 * 90) return;
    storage.setLastNear(near.store.id, Date.now());
    void notify(
      `Estás cerca de ${near.store.name}`,
      "Tenés ítems pendientes. Entrá y pedilos por WhatsApp o tachalos al comprar.",
      `near-${near.store.id}`,
    );
  }, [geo, lists, profile]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  const activeList = useMemo(
    () => lists.find((l) => l.id === activeId) ?? lists[0] ?? null,
    [lists, activeId],
  );

  const patchList = useCallback(
    (listId: string, fn: (list: ShoppingList) => ShoppingList) => {
      setLists((prev) => prev.map((l) => (l.id === listId ? fn(l) : l)));
    },
    [],
  );

  const value = useMemo<AppState>(
    () => ({
      ready,
      profile,
      lists,
      activeList,
      geo,
      geoError,
      completeOnboarding: async (name, specialty) => {
        const next = defaultProfile(name.trim() || "Técnico", specialty);
        persistProfile(next);
        const ok = await enableNotifications();
        persistProfile({ ...next, notifications: ok });
        if (ok) {
          await notify(
            "CallTecnics listo",
            "Tu asistente te va a recordar la lista para no llegar a la tienda con las manos vacías.",
            "welcome",
          );
        }
      },
      updateProfile: (patch) => {
        if (!profile) return;
        persistProfile({ ...profile, ...patch });
      },
      setActiveList: (id) => setActiveId(id),
      createList: (title) => {
        const list = newList(title);
        setLists((prev) => [list, ...prev]);
        setActiveId(list.id);
      },
      renameList: (id, title) =>
        patchList(id, (l) => ({ ...l, title: title.trim() || l.title })),
      deleteList: (id) => {
        setLists((prev) => {
          const next = prev.filter((l) => l.id !== id);
          if (next.length === 0) {
            const fresh = newList("Lista de hoy");
            setActiveId(fresh.id);
            return [fresh];
          }
          if (activeId === id) setActiveId(next[0].id);
          return next;
        });
      },
      addItem: (name, extra) => {
        if (!activeList || !name.trim()) return;
        patchList(activeList.id, (l) => ({
          ...l,
          items: [newItem(name, extra), ...l.items],
        }));
      },
      addItems: (names) => {
        if (!activeList) return;
        const items = names
          .map((n) => n.trim())
          .filter(Boolean)
          .map((n) => newItem(n));
        patchList(activeList.id, (l) => ({
          ...l,
          items: [...items, ...l.items],
        }));
      },
      toggleItem: (id) => {
        if (!activeList) return;
        patchList(activeList.id, (l) => ({
          ...l,
          items: l.items.map((i) =>
            i.id === id ? { ...i, done: !i.done } : i,
          ),
        }));
      },
      removeItem: (id) => {
        if (!activeList) return;
        patchList(activeList.id, (l) => ({
          ...l,
          items: l.items.filter((i) => i.id !== id),
        }));
      },
      assignStore: (itemId, storeId) => {
        if (!activeList) return;
        patchList(activeList.id, (l) => ({
          ...l,
          items: l.items.map((i) =>
            i.id === itemId ? { ...i, storeId } : i,
          ),
        }));
      },
      locate,
      requestPush,
    }),
    [
      activeId,
      activeList,
      geo,
      geoError,
      lists,
      locate,
      patchList,
      persistProfile,
      profile,
      ready,
      requestPush,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export function useOptionalApp() {
  return useContext(Ctx);
}

