import type { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type CategoryKey = 'gastronomia' | 'hospedajes' | 'experiencias' | 'emergencias' | 'reciclaje';

export type EventType = 'cultural' | 'deportiva' | 'recreativa' | 'comunitaria';

export interface EventItem {
  id: string;
  title: string;
  date: string; // AAAA-MM-DD
  type: EventType;
  place: string;
  time: string;
  description: string;
  en?: { title: string; place?: string; time?: string; description: string }; // traducción al inglés
}

export interface Category {
  key: CategoryKey;
  title: string; // título grande de la pantalla
  label: string; // nombre corto (tarjetas / pestañas)
  subtitle: string;
  intro: string;
  icon: IconName;
  color: string; // color del marcador en el mapa (token de src/theme)
  en: { title: string; label: string; subtitle: string; intro: string };
}

// Horario estructurado (filtro "Abierto ahora", tarea 4.4).
// - days: 0 = domingo … 6 = sábado (igual que Date.getDay()).
// - open / close: "HH:MM" en hora de Chile continental. close "24:00" = hasta medianoche.
//   Si close es menor que open, el horario cruza la medianoche (ej.: 20:00 a 02:00).
// - Abierto 24 horas todos los días: [{ days: [0,1,2,3,4,5,6], open: '00:00', close: '24:00' }].
// Varios tramos el mismo día = varias reglas (ej.: almuerzo y cena).
export interface OpeningRule {
  days: number[];
  open: string;
  close: string;
}

export interface PlaceContact {
  whatsapp?: string; // solo dígitos con código de país, ej.: 56900000101
  email?: string;
  website?: string; // https://…
  instagram?: string; // usuario sin @
}

// Bloque "Datos útiles" (tarea 5.4): se muestra solo lo que existe.
export interface PlaceDetails {
  price?: string;
  entry?: string;
  tips?: string;
}

export interface Place {
  id: string;
  category: CategoryKey;
  title: string;
  area: string; // sector de la isla: Achao, Putique, Quinchao, Palqui... (cumple el rol del campo `sector` de la tarea 2.6)
  tag: string;
  image?: string | number | null;
  images?: string[]; // galería adicional (tarea 5.1); la primera foto sigue siendo `image`
  note?: string | null; // horario o dato corto
  description?: string | null;
  address?: string | null;
  phone?: string | null;
  lat?: number | null;
  lng?: number | null;
  featured?: boolean; // aparece en "Imperdibles" (Inicio)
  hours?: OpeningRule[];
  contact?: PlaceContact;
  details?: PlaceDetails;
  demo?: boolean; // datos ficticios de demostración: la ficha lo avisa
  en?: { tag?: string; note?: string; description?: string; details?: PlaceDetails }; // traducción al inglés
}
