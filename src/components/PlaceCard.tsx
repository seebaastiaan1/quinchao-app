import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { cleanText } from '@/data/availability';
import { isOpenAt } from '@/data/hours';
import type { Place } from '@/data/types';
import { useI18n } from '@/i18n';
import { colors, fonts, radius, shadow, spacing } from '@/theme';
import { AppText } from './AppText';
import { PlaceImage } from './PlaceImage';

// Tarjeta de lugar. Recibe el lugar ya traducido (localizePlace). `extra`: dato adicional, por ejemplo la distancia.
export function PlaceCard({ place, onPress, extra }: { place: Place; onPress: () => void; extra?: string }) {
  const { t } = useI18n();
  const isEmergency = place.category === 'emergencias';
  const area = cleanText(place.area);
  const tag = cleanText(place.tag);
  const title = cleanText(place.title) ?? t.notAvailable;
  const note = cleanText(place.note);
  const open = isOpenAt(place.hours);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={title} style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
      <View>
        <PlaceImage image={place.image} style={styles.image} />
        {tag && (
          <View style={styles.tag}>
            <AppText variant="small" style={{ color: colors.navy }}>{tag}</AppText>
          </View>
        )}
      </View>
      <View style={styles.copy}>
        {(area || extra) && <AppText variant="small">{[area, extra].filter(Boolean).join(' · ')}</AppText>}
        <AppText variant="heading">{title}</AppText>
        {note && (
          <View style={styles.note}>
            <Ionicons name={isEmergency ? 'call-outline' : 'time-outline'} size={15} color={colors.turquoise} />
            <AppText variant="small" style={{ flex: 1 }}>{note}</AppText>
          </View>
        )}
        {open !== null && (
          <View style={styles.status}>
            <View style={[styles.dot, { backgroundColor: open ? colors.green : colors.danger }]} />
            <AppText variant="small" style={[styles.statusText, { color: open ? colors.green : colors.danger }]}>{open ? t.place.openNow : t.place.closedNow}</AppText>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, ...shadow },
  image: { width: '100%', height: 160, backgroundColor: colors.mist },
  tag: { position: 'absolute', top: spacing.md, left: spacing.md, backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  copy: { padding: spacing.lg, gap: 4 },
  note: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontFamily: fonts.medium },
});
