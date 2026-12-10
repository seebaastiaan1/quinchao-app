import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import type { IconName } from './types';

// Clima real de Achao desde Open-Meteo (https://open-meteo.com): gratuito y sin API key.
// TODO(equipo): el plan gratuito de Open-Meteo es para uso no comercial; confirmar con la municipalidad
// o cambiar a un plan pagado / otra fuente si la app se publica comercialmente.
const ACHAO = { lat: -42.4709, lng: -73.4909 };
const URL =
  'https://api.open-meteo.com/v1/forecast' +
  `?latitude=${ACHAO.lat}&longitude=${ACHAO.lng}` +
  '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
  '&timezone=America%2FSantiago&forecast_days=5';
const STORAGE_KEY = 'quinchao:weather:v1';
const MAX_AGE_MS = 30 * 60 * 1000; // se vuelve a consultar cada 30 minutos

export interface WeatherDay {
  date: string; // AAAA-MM-DD
  code: number;
  max: number;
  min: number;
  rain: number | null; // probabilidad de lluvia %
  sunrise: string; // HH:MM
  sunset: string;
}

export interface Weather {
  fetchedAt: string; // ISO
  current: { temp: number; feels: number; humidity: number; wind: number; code: number; isDay: boolean };
  days: WeatherDay[];
}

// Códigos WMO que entrega Open-Meteo → descripción e ícono
type Kind = 'clear' | 'partly' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'showers' | 'snow' | 'storm';
const kindOf = (code: number): Kind => {
  if (code === 0 || code === 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if ((code >= 61 && code <= 67)) return 'rain';
  if (code >= 80 && code <= 82) return 'showers';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  return 'cloudy';
};

const LABELS: Record<Kind, { es: string; en: string }> = {
  clear: { es: 'Despejado', en: 'Clear' },
  partly: { es: 'Parcialmente nublado', en: 'Partly cloudy' },
  cloudy: { es: 'Nublado', en: 'Cloudy' },
  fog: { es: 'Niebla', en: 'Fog' },
  drizzle: { es: 'Llovizna', en: 'Drizzle' },
  rain: { es: 'Lluvia', en: 'Rain' },
  showers: { es: 'Chubascos', en: 'Showers' },
  snow: { es: 'Nieve', en: 'Snow' },
  storm: { es: 'Tormenta eléctrica', en: 'Thunderstorm' },
};

const ICONS: Record<Kind, IconName> = {
  clear: 'sunny-outline',
  partly: 'partly-sunny-outline',
  cloudy: 'cloudy-outline',
  fog: 'cloudy-outline',
  drizzle: 'rainy-outline',
  rain: 'rainy-outline',
  showers: 'rainy-outline',
  snow: 'snow-outline',
  storm: 'thunderstorm-outline',
};

export const weatherLabel = (code: number, lang: 'es' | 'en') => LABELS[kindOf(code)][lang];
export const weatherIcon = (code: number, isDay = true): IconName => {
  const kind = kindOf(code);
  if (!isDay && kind === 'clear') return 'moon-outline';
  if (!isDay && kind === 'partly') return 'cloudy-night-outline';
  return ICONS[kind];
};

const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const record = (v: unknown): Record<string, unknown> => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});
const timeOf = (iso: unknown) => (typeof iso === 'string' ? iso.slice(11, 16) : '');

function parse(json: unknown): Weather | null {
  const root = record(json);
  const c = record(root.current);
  const d = record(root.daily);
  const dates = arr(d.time);
  if (typeof c.temperature_2m !== 'number' || dates.length === 0) return null;
  return {
    fetchedAt: new Date().toISOString(),
    current: {
      temp: Math.round(num(c.temperature_2m)),
      feels: Math.round(num(c.apparent_temperature)),
      humidity: Math.round(num(c.relative_humidity_2m)),
      wind: Math.round(num(c.wind_speed_10m)),
      code: num(c.weather_code),
      isDay: c.is_day !== 0,
    },
    days: dates.map((date, i) => {
      const rain = arr(d.precipitation_probability_max)[i];
      return {
        date: String(date),
        code: num(arr(d.weather_code)[i]),
        max: Math.round(num(arr(d.temperature_2m_max)[i])),
        min: Math.round(num(arr(d.temperature_2m_min)[i])),
        rain: typeof rain === 'number' ? rain : null,
        sunrise: timeOf(arr(d.sunrise)[i]),
        sunset: timeOf(arr(d.sunset)[i]),
      };
    }),
  };
}

const isWeather = (v: unknown): v is Weather => {
  const r = record(v);
  return typeof r.fetchedAt === 'string' && typeof record(r.current).temp === 'number' && Array.isArray(r.days);
};

async function loadCached(): Promise<Weather | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const data: unknown = raw ? JSON.parse(raw) : null;
    return isWeather(data) ? data : null;
  } catch {
    return null;
  }
}

async function fetchWeather(): Promise<Weather> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = parse(await res.json());
    if (!data) throw new Error('Respuesta inválida');
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {
      // Sin caché: la próxima vez se vuelve a consultar
    });
    return data;
  } finally {
    clearTimeout(timer);
  }
}

// Pronóstico con caché: muestra al tiro el último guardado y lo actualiza si tiene más de 30 minutos.
export function useWeather(isOnline: boolean) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const refresh = useCallback(async (cached: Weather | null) => {
    const fresh = cached && Date.now() - new Date(cached.fetchedAt).getTime() < MAX_AGE_MS;
    if (fresh || !isOnline) {
      setLoading(false);
      setError(!cached && !isOnline);
      return;
    }
    setLoading(true);
    try {
      setWeather(await fetchWeather());
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [isOnline]);

  useEffect(() => {
    let active = true;
    loadCached().then((cached) => {
      if (!active) return;
      if (cached) setWeather(cached);
      refresh(cached);
    });
    return () => {
      active = false;
    };
  }, [refresh]);

  return { weather, loading, error, retry: () => refresh(null) };
}
