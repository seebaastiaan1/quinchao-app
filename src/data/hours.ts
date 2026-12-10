import type { OpeningRule } from './types';

// Horarios estructurados (formato en types.ts → OpeningRule). Se evalúan en hora de Chile continental.
const TIME_ZONE = 'America/Santiago';

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
};

// Día (0 = domingo) y minuto del día en Chile; si el teléfono no soporta zonas horarias se usa su hora local.
function chileNow(date: Date): { day: number; minutes: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));
    if (day >= 0 && Number.isFinite(minutes)) return { day, minutes };
  } catch {
    // Intl sin soporte de zonas horarias
  }
  return { day: date.getDay(), minutes: date.getHours() * 60 + date.getMinutes() };
}

// true / false si hay horario; null si el lugar no tiene horario estructurado (no se puede saber).
export function isOpenAt(hours: OpeningRule[] | undefined, date: Date = new Date()): boolean | null {
  if (!hours || hours.length === 0) return null;
  const { day, minutes } = chileNow(date);
  const yesterday = (day + 6) % 7;
  return hours.some((rule) => {
    const open = toMinutes(rule.open);
    const close = toMinutes(rule.close);
    if (close > open) return rule.days.includes(day) && minutes >= open && minutes < close;
    // Cruza la medianoche: abierto desde `open` hoy o hasta `close` si abrió ayer
    return (rule.days.includes(day) && minutes >= open) || (rule.days.includes(yesterday) && minutes < close);
  });
}

const sameDays = (a: number[], b: number[]) => a.length === b.length && a.every((d, i) => d === b[i]);

// Ej.: [1,2,3,4,5] → "Lun–Vie"; [0,5,6] → "Vie–Dom"; [3,6] → "Mié, Sáb"
function daysLabel(days: number[], names: string[], everyDay: string): string {
  const order = [1, 2, 3, 4, 5, 6, 0]; // semana desde el lunes
  const sorted = order.filter((d) => days.includes(d));
  if (sorted.length === 7) return everyDay;
  const positions = sorted.map((d) => order.indexOf(d));
  const consecutive = positions.every((p, i) => i === 0 || p === positions[i - 1] + 1);
  if (consecutive && sorted.length >= 3) return `${names[sorted[0]]}–${names[sorted[sorted.length - 1]]}`;
  return sorted.map((d) => names[d]).join(', ');
}

// Líneas para mostrar en la ficha: agrupa los tramos que comparten días.
export function formatHours(hours: OpeningRule[], t: { days: string[]; allDay: string; everyDay: string; to: string }): string[] {
  if (hours.every((r) => r.days.length === 7 && r.open === '00:00' && r.close === '24:00')) return [t.allDay];
  const groups: { days: number[]; ranges: string[] }[] = [];
  for (const rule of hours) {
    const days = [...rule.days].sort();
    const range = `${rule.open} ${t.to} ${rule.close}`;
    const group = groups.find((g) => sameDays(g.days, days));
    if (group) group.ranges.push(range);
    else groups.push({ days, ranges: [range] });
  }
  return groups.map((g) => `${daysLabel(g.days, t.days, t.everyDay)} · ${g.ranges.join(' / ')}`);
}
