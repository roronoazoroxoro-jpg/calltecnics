export type SpecialtyId =
  | "computacion"
  | "electricidad"
  | "electrodomesticos"
  | "refrigeracion"
  | "aires"
  | "electronica"
  | "celulares"
  | "multirubro";

export type Store = {
  id: string;
  name: string;
  branch?: string;
  address: string;
  neighborhood?: string;
  city: "Posadas" | "Garupá";
  lat: number;
  lng: number;
  phone?: string;
  whatsapp?: string;
  website?: string;
  email?: string;
  hours: string;
  categories: SpecialtyId[];
  sells: string[];
  hasWeb: boolean;
  hideOnMap?: boolean;
};

export type ListItem = {
  id: string;
  name: string;
  qty: number;
  note?: string;
  done: boolean;
  storeId?: string;
  createdAt: number;
};

export type ShoppingList = {
  id: string;
  title: string;
  items: ListItem[];
  createdAt: number;
};

export type TechnicianProfile = {
  name: string;
  specialty: SpecialtyId;
  reminderHour: number;
  reminderMinute: number;
  notifications: boolean;
  onboarded: boolean;
};
