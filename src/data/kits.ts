import type { SpecialtyId } from "@/lib/types";

export type Kit = {
  id: string;
  title: string;
  specialty: SpecialtyId;
  items: string[];
};

export const KITS: Kit[] = [
  {
    id: "kit-aire",
    title: "Instalación de aire",
    specialty: "aires",
    items: [
      "Caño de cobre 1/4 - 3/8",
      "Aislante para caño",
      "Ménsulas",
      "Cinta de aluminio",
      "Kit de limpieza",
      "Manguera de desagote",
    ],
  },
  {
    id: "kit-gas",
    title: "Carga de gas / service",
    specialty: "refrigeracion",
    items: [
      "Gas R410A",
      "Gas R32",
      "Filtro deshidratador",
      "Válvula de servicio",
      "MAPP",
    ],
  },
  {
    id: "kit-heladera",
    title: "Heladera familiar",
    specialty: "refrigeracion",
    items: [
      "Motocompresor",
      "Relay y térmico",
      "Burlete",
      "Termostato",
      "Filtro",
    ],
  },
  {
    id: "kit-lavarropas",
    title: "Lavarropas automático",
    specialty: "electrodomesticos",
    items: [
      "Correa",
      "Rulemán y retén",
      "Bomba de desagote",
      "Electroválvula",
      "Blocapuerta",
      "Amortiguadores",
    ],
  },
  {
    id: "kit-tablero",
    title: "Tablero domiciliario",
    specialty: "electricidad",
    items: [
      "Térmica bipolar 25A",
      "Disyuntor diferencial",
      "Gabinete 8 a 12 módulos",
      "Cable 2.5 mm",
      "Cable 4 mm",
      "Borneras",
    ],
  },
  {
    id: "kit-notebook",
    title: "Notebook no enciende",
    specialty: "computacion",
    items: [
      "Cargador compatible",
      "Pasta térmica",
      "Pasta de soldar",
      "Pasta térmica alta densidad",
      "Alcohol isopropílico",
    ],
  },
  {
    id: "kit-tv",
    title: "Smart TV sin imagen",
    specialty: "electronica",
    items: [
      "Tiras LED",
      "Fuente / main",
      "Capacitores electrolíticos",
      "Cinta térmica",
    ],
  },
  {
    id: "kit-celu",
    title: "Service de celular",
    specialty: "celulares",
    items: [
      "Pantalla compatible",
      "Batería",
      "Flex de carga",
      "Pegamento OCA / tapa",
    ],
  },
];
