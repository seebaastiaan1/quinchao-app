import NetInfo from '@react-native-community/netinfo';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { OFFLINE_VERSION, isRemoteImage, offlineImages } from '@/data/offline';
import { usePlaces } from '@/data/placesStore';
import { downloadPack, loadManifest, localUri, offlineSupported, removePack } from './storage';
import type { OfflineManifest } from './types';

// Estado de la copia sin conexión:
// - checking: leyendo el teléfono al abrir la app
// - none: todavía no existe una copia
// - outdated: hay copia, pero falta contenido nuevo
// - downloading: descarga en curso
// - ready: copia completa y al día
export type OfflineStatus = 'checking' | 'none' | 'outdated' | 'downloading' | 'ready';

// Resultado de la última acción; el texto (español / inglés) lo arma OfflineCard
export type OfflineMessage =
  | { key: 'needOnline' | 'saved' | 'saveFailed' | 'removed' | 'removeFailed' }
  | { key: 'partial'; failed: number; total: number };

interface OfflineContextValue {
  supported: boolean; // false en navegador
  isOnline: boolean;
  status: OfflineStatus;
  progress: { done: number; total: number };
  manifest: OfflineManifest | null;
  message: OfflineMessage | null; // resultado de la última acción, para mostrar al usuario
  download: () => Promise<void>;
  remove: () => Promise<void>;
  imageSource: (image: string | number) => ImageSourcePropType; // usa la foto guardada si existe
  hasLocalCopy: (image: string | number) => boolean;
}

const OfflineContext = createContext<OfflineContextValue | null>(null);

const isComplete = (manifest: OfflineManifest, urls: string[]): boolean =>
  manifest.version === OFFLINE_VERSION && urls.every((url) => url in manifest.files);

export function OfflineProvider({ children }: { children: ReactNode }) {
  const { places } = usePlaces();
  const urls = useMemo(() => offlineImages(places), [places]);
  const [isOnline, setIsOnline] = useState(true);
  const [onWifi, setOnWifi] = useState(false);
  const [manifest, setManifest] = useState<OfflineManifest | null>(null);
  const [checked, setChecked] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [message, setMessage] = useState<OfflineMessage | null>(null);
  const autoTried = useRef(false);

  // Conexión: `isInternetReachable` puede ser null mientras se comprueba; solo se considera sin conexión si es false.
  useEffect(
    () =>
      NetInfo.addEventListener((state) => {
        setIsOnline(state.isConnected !== false && state.isInternetReachable !== false);
        setOnWifi(state.type === 'wifi' && state.isConnected === true);
      }),
    [],
  );

  useEffect(() => {
    loadManifest().then((saved) => {
      setManifest(saved);
      setChecked(true);
    });
  }, []);

  const download = useCallback(async () => {
    if (!offlineSupported || downloading) return;
    if (!isOnline) {
      setMessage({ key: 'needOnline' });
      return;
    }
    setDownloading(true);
    setMessage(null);
    setProgress({ done: 0, total: urls.length });
    try {
      const result = await downloadPack(urls, OFFLINE_VERSION, (done, total) => setProgress({ done, total }));
      setManifest(result.manifest);
      setMessage(result.failed === 0 ? { key: 'saved' } : { key: 'partial', failed: result.failed, total: urls.length });
    } catch {
      setMessage({ key: 'saveFailed' });
    } finally {
      setDownloading(false);
    }
  }, [downloading, isOnline, urls]);

  const remove = useCallback(async () => {
    if (downloading) return;
    try {
      await removePack();
      setManifest(null);
      setMessage({ key: 'removed' });
    } catch {
      setMessage({ key: 'removeFailed' });
    }
  }, [downloading]);

  const status: OfflineStatus = !checked ? 'checking' : downloading ? 'downloading' : !manifest ? 'none' : isComplete(manifest, urls) ? 'ready' : 'outdated';

  // Descarga automática solo con Wi-Fi (una vez por sesión), para no gastar los datos móviles del usuario.
  // Con datos móviles la descarga se inicia a mano desde la pestaña Información.
  useEffect(() => {
    if (!offlineSupported || autoTried.current || !onWifi || !isOnline) return;
    if (status !== 'none' && status !== 'outdated') return;
    autoTried.current = true;
    download();
  }, [status, onWifi, isOnline, download]);

  const value = useMemo<OfflineContextValue>(
    () => ({
      supported: offlineSupported,
      isOnline,
      status,
      progress,
      manifest,
      message,
      download,
      remove,
      imageSource: (image) => {
        if (typeof image !== 'string') return image;
        if (!isRemoteImage(image)) return { uri: image };
        return { uri: localUri(manifest, image) ?? image };
      },
      hasLocalCopy: (image) => !isRemoteImage(image) || localUri(manifest, image) !== null,
    }),
    [isOnline, status, progress, manifest, message, download, remove],
  );

  return <OfflineContext.Provider value={value}>{children}</OfflineContext.Provider>;
}

export function useOffline(): OfflineContextValue {
  const value = useContext(OfflineContext);
  if (!value) throw new Error('useOffline debe usarse dentro de <OfflineProvider>');
  return value;
}
