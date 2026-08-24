"use client";

import { useEffect, useMemo } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import Link from "next/link";
import { storeLabel } from "@/data/stores";
import { formatKm, haversineKm } from "@/lib/geo";
import type { Store } from "@/lib/types";
import "leaflet/dist/leaflet.css";

function pin(color: string) {
  return L.divIcon({
    className: "",
    iconSize: [28, 36],
    iconAnchor: [14, 34],
    popupAnchor: [0, -28],
    html: `<svg width="28" height="36" viewBox="0 0 28 36" fill="none"><path d="M14 0C6.3 0 0 6.1 0 13.6c0 9.6 14 22.4 14 22.4S28 23.2 28 13.6C28 6.1 21.7 0 14 0Z" fill="${color}"/><circle cx="14" cy="13.5" r="5.2" fill="#071018"/></svg>`,
  });
}

const storeIcon = pin("#E8C46E");
const meIcon = pin("#5EE0B5");

function Fit({
  stores,
  geo,
}: {
  stores: Store[];
  geo: { lat: number; lng: number } | null;
}) {
  const map = useMap();
  useEffect(() => {
    const points: [number, number][] = stores.map((s) => [s.lat, s.lng]);
    if (geo) points.push([geo.lat, geo.lng]);
    if (!points.length) return;
    if (points.length === 1) {
      map.setView(points[0], 14);
      return;
    }
    map.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 15 });
  }, [geo, map, stores]);
  return null;
}

export default function StoreMapInner({
  stores,
  geo,
}: {
  stores: Store[];
  geo: { lat: number; lng: number } | null;
}) {
  const center = useMemo<[number, number]>(
    () => [geo?.lat ?? -27.36708, geo?.lng ?? -55.89608],
    [geo],
  );

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="h-[62vh] min-h-[420px] w-full rounded-3xl md:h-[70vh]"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Fit stores={stores} geo={geo} />
      {geo && (
        <Marker position={[geo.lat, geo.lng]} icon={meIcon}>
          <Popup>Estás acá</Popup>
        </Marker>
      )}
      {stores.map((store) => {
        const km = geo
          ? haversineKm(geo.lat, geo.lng, store.lat, store.lng)
          : undefined;
        return (
          <Marker
            key={store.id}
            position={[store.lat, store.lng]}
            icon={storeIcon}
          >
            <Popup>
              <div className="min-w-[180px] text-[#071018]">
                <strong>{storeLabel(store)}</strong>
                <div>{store.address}</div>
                {typeof km === "number" && <div>{formatKm(km)}</div>}
                <Link href={`/tiendas/${store.id}`}>Abrir ficha →</Link>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
