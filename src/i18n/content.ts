import { useMemo } from 'react';
import { categories, getCategory } from '@/data/categories';
import type { Category, EventItem, Place } from '@/data/types';
import { useI18n } from './LanguageProvider';
import type { Lang } from './strings';

// Traduce los contenidos de src/data usando su campo `en` (si falta una traducción se muestra el español).

export function localizePlace(place: Place, lang: Lang): Place {
  if (lang === 'es' || !place.en) return place;
  const { en } = place;
  return {
    ...place,
    tag: en.tag ?? place.tag,
    note: en.note ?? place.note,
    description: en.description ?? place.description,
    details: place.details ? { ...place.details, ...en.details } : en.details,
  };
}

export const localizeCategory = (category: Category, lang: Lang): Category => (lang === 'es' ? category : { ...category, ...category.en });

export function localizeEvent(event: EventItem, lang: Lang): EventItem {
  if (lang === 'es' || !event.en) return event;
  return { ...event, title: event.en.title, place: event.en.place ?? event.place, time: event.en.time ?? event.time, description: event.en.description };
}

export function useCategories(): Category[] {
  const { lang } = useI18n();
  return useMemo(() => categories.map((c) => localizeCategory(c, lang)), [lang]);
}

export function useCategory(key: string | undefined): Category | undefined {
  const { lang } = useI18n();
  return useMemo(() => {
    const category = key ? getCategory(key) : undefined;
    return category && localizeCategory(category, lang);
  }, [key, lang]);
}

export function useLocalizedPlace(place: Place): Place;
export function useLocalizedPlace(place: Place | undefined): Place | undefined;
export function useLocalizedPlace(place: Place | undefined): Place | undefined {
  const { lang } = useI18n();
  return useMemo(() => place && localizePlace(place, lang), [place, lang]);
}
