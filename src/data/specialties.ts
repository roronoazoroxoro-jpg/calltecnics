import type { LucideIcon } from "lucide-react";
import {
  Laptop,
  Zap,
  WashingMachine,
  Snowflake,
  Wind,
  Tv,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { SpecialtyId } from "@/lib/types";

export type Specialty = {
  id: SpecialtyId;
  label: string;
  short: string;
  blurb: string;
  icon: LucideIcon;
};

export const SPECIALTIES: Specialty[] = [
  {
    id: "computacion",
    label: "Técnico en computadoras",
    short: "Computación",
    blurb: "Notebooks, PC, fuentes, pantallas e insumos.",
    icon: Laptop,
  },
  {
    id: "electricidad",
    label: "Técnico en electricidad",
    short: "Electricidad",
    blurb: "Cables, termomagnéticas, tableros e iluminación.",
    icon: Zap,
  },
  {
    id: "electrodomesticos",
    label: "Técnico en electrodomésticos",
    short: "Electrodomésticos",
    blurb: "Lavarropas, hornos, aspiradoras y línea blanca.",
    icon: WashingMachine,
  },
  {
    id: "refrigeracion",
    label: "Técnico en refrigeración",
    short: "Refrigeración",
    blurb: "Heladeras, gases, motocompresores y herramientas.",
    icon: Snowflake,
  },
  {
    id: "aires",
    label: "Técnico en aires acondicionados",
    short: "Aires",
    blurb: "Kits de instalación, caños, placas y rotativos.",
    icon: Wind,
  },
  {
    id: "electronica",
    label: "Técnico en electrónica y TV",
    short: "Electrónica",
    blurb: "Smart TV, audio, placas y componentes.",
    icon: Tv,
  },
  {
    id: "celulares",
    label: "Técnico en celulares",
    short: "Celulares",
    blurb: "Pantallas, baterías, flex y accesorios.",
    icon: Smartphone,
  },
  {
    id: "multirubro",
    label: "Técnico multirubro",
    short: "Multirubro",
    blurb: "Un poco de todo: te muestro el mapa completo.",
    icon: Wrench,
  },
];

export function getSpecialty(id: SpecialtyId) {
  return SPECIALTIES.find((s) => s.id === id) ?? SPECIALTIES[7];
}
