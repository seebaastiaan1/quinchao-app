import { Alert, Linking, Share } from 'react-native';
import { getStrings } from '@/i18n';
import { cleanPhone, hasValidLocation } from './availability';
import type { Place } from './types';

// Números de emergencia de Chile (RF-06). Funcionan sin internet y sin saldo.
export const EMERGENCY_NUMBERS = [
  { number: '131', key: 'salud', icon: 'medkit-outline' },
  { number: '132', key: 'bomberos', icon: 'flame-outline' },
  { number: '133', key: 'carabineros', icon: 'shield-outline' },
  { number: '137', key: 'maritima', icon: 'boat-outline' },
] as const;

export type EmergencyKey = (typeof EMERGENCY_NUMBERS)[number]['key'];

const isEmergencyNumber = (phone: string) => EMERGENCY_NUMBERS.some((e) => e.number === phone.replace(/\s/g, ''));

function dial(phone: string) {
  Linking.openURL(`tel:${phone.replace(/\s/g, '')}`).catch(() => Alert.alert(getStrings().actions.phoneFailed));
}

// Llama a un teléfono. Los números de emergencia piden confirmación (tarea 8.3) para evitar llamadas por error.
export function callPlace(phone?: string | null, name?: string) {
  const t = getStrings();
  const validPhone = cleanPhone(phone);
  if (!validPhone) {
    Alert.alert(t.actions.noContactTitle, t.actions.noContactText);
    return;
  }
  if (!isEmergencyNumber(validPhone)) {
    dial(validPhone);
    return;
  }
  const service = EMERGENCY_NUMBERS.find((e) => e.number === validPhone.replace(/\s/g, ''));
  const label = name ?? (service ? t.emergency.services[service.key] : validPhone);
  Alert.alert(t.emergency.confirmTitle(validPhone), t.emergency.confirmText(label, validPhone), [
    { text: t.cancel, style: 'cancel' },
    { text: t.emergency.call, style: 'destructive', onPress: () => dial(validPhone) },
  ]);
}

// Abre un enlace fuera de la app (navegador, WhatsApp, correo…)
export function openExternal(url: string) {
  Linking.openURL(url).catch(() => Alert.alert(getStrings().place.openFailed));
}

export const whatsappUrl = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;
export const instagramUrl = (user: string) => `https://www.instagram.com/${user.replace(/^@/, '')}`;

const mapsUrl = (place: Pick<Place, 'lat' | 'lng'>) =>
  hasValidLocation(place) ? `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}` : null;

// Abre la navegación solo cuando existen coordenadas válidas y confirmadas.
export function openDirections(place: Pick<Place, 'lat' | 'lng'>) {
  const t = getStrings();
  if (!hasValidLocation(place)) {
    Alert.alert(t.actions.noLocationTitle, t.actions.noLocationText);
    return;
  }
  Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`).catch(() => Alert.alert(t.actions.mapFailed));
}

// Comparte el lugar (tarea 5.3): título, dirección y enlace al mapa si tiene coordenadas.
export function sharePlace(place: Place) {
  const t = getStrings();
  const lines = [t.place.shareText(place.title), place.address, mapsUrl(place)].filter((v): v is string => !!v && v.trim().length > 0);
  Share.share({ title: place.title, message: lines.join('\n') }).catch(() => {
    // El usuario canceló o el sistema no permite compartir
  });
}
