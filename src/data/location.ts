import * as Location from 'expo-location';

// Ubicación del usuario para el filtro "Cerca de mí" (tarea 4.5). El permiso se pide solo al tocar el filtro.
export type LocationResult = { status: 'ok'; lat: number; lng: number } | { status: 'denied' } | { status: 'error' };

export async function requestLocation(): Promise<LocationResult> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return { status: 'denied' };
    const last = await Location.getLastKnownPositionAsync({ maxAge: 5 * 60 * 1000 });
    const position = last ?? (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
    return { status: 'ok', lat: position.coords.latitude, lng: position.coords.longitude };
  } catch {
    return { status: 'error' };
  }
}

// Distancia aproximada en km (suficiente para ordenar lugares cercanos)
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const x = (b.lng - a.lng) * rad * Math.cos(((a.lat + b.lat) / 2) * rad);
  const y = (b.lat - a.lat) * rad;
  return Math.sqrt(x * x + y * y) * 6371;
}
