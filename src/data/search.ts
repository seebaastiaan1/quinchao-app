import { getCategory } from './categories';
import type { Place } from './types';

// Búsqueda de Explorar (tarea 4.1): ignora mayúsculas, tildes y signos de puntuación (".", ",", "-", "¿?"…).
// El texto se divide en palabras y un lugar coincide si contiene TODAS las palabras en alguno de sus campos
// (en español o en inglés). Así "Achao.", "iglesia, achao" o "cabañas." encuentran resultados.

export function normalizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9ñ]+/g, ' ')
    .trim();
}

export const searchTerms = (query: string): string[] => normalizeText(query).split(' ').filter(Boolean);

function searchableText(p: Place): string {
  const category = getCategory(p.category);
  return normalizeText(
    [p.title, p.area, p.tag, p.note, p.description, p.address, category?.label, category?.en.label, p.en?.tag, p.en?.note, p.en?.description]
      .filter((v): v is string => typeof v === 'string')
      .join(' '),
  );
}

export function searchPlaces(list: Place[], query: string): Place[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  const scored = list.flatMap((p) => {
    const text = searchableText(p);
    if (!terms.every((t) => text.includes(t))) return [];
    // Primero los que coinciden en el nombre
    const title = normalizeText(p.title);
    const score = terms.filter((t) => title.includes(t)).length;
    return [{ p, score }];
  });
  return scored.sort((a, b) => b.score - a.score).map((s) => s.p);
}
