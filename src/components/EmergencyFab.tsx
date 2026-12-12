import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useI18n } from '@/i18n';
import { colors, shadow, spacing } from '@/theme';

// Alto aproximado de la barra de pestañas (sin el margen inferior seguro)
const TAB_BAR = 60;
// En el mapa el botón sube por encima de las tarjetas inferiores
const MAP_CARDS = 160;

// Botón rojo flotante de emergencias en todas las pestañas (tarea 8.2): abre la lista de números y servicios.
export function EmergencyFab() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { t } = useI18n();
  const bottom = insets.bottom + TAB_BAR + spacing.xl + (pathname === '/map' ? MAP_CARDS : 0);
  const right = insets.right + spacing.lg;

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/category/[key]', params: { key: 'emergencias' } })}
      accessibilityRole="button"
      accessibilityLabel={t.emergency.fab}
      hitSlop={8}
      style={({ pressed }) => [styles.fab, { bottom, right }, pressed && { opacity: 0.85 }]}
    >
      <Ionicons name="call" size={24} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', width: 56, height: 56, borderRadius: 28, backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center', ...shadow },
});
