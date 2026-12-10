import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { strings, type Lang, type Strings } from './strings';

// Idioma de la interfaz (español / inglés). Se guarda en el teléfono y, la primera vez, se toma del idioma del sistema.
const STORAGE_KEY = 'quinchao:lang';

const isLang = (value: unknown): value is Lang => value === 'es' || value === 'en';

function deviceLang(): Lang {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith('en') ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

// Copia del idioma actual para código fuera de React (alertas de src/data/actions.ts)
let currentLang: Lang = deviceLang();
export const getLang = (): Lang => currentLang;
export const getStrings = (): Strings => strings[currentLang];

interface LanguageContextValue {
  lang: Lang;
  t: Strings;
  locale: string; // para Intl (fechas)
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(currentLang);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (isLang(saved)) {
          currentLang = saved;
          setLangState(saved);
        }
      })
      .catch(() => {
        // Sin lectura se mantiene el idioma del sistema.
      });
  }, []);

  const setLang = useCallback((next: Lang) => {
    currentLang = next;
    setLangState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
      // Si no se guarda, el cambio dura mientras la app esté abierta.
    });
  }, []);

  const value = useMemo(() => ({ lang, t: strings[lang], locale: lang === 'en' ? 'en-US' : 'es-CL', setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n debe usarse dentro de <LanguageProvider>.');
  return context;
}
