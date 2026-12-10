import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Button, EmergencyBar, EmptyState, Pill, PlaceCard, Screen, SectionHeader } from '@/components';
import { hasValidLocation } from '@/data/availability';
import { isOpenAt } from '@/data/hours';
import { distanceKm, requestLocation } from '@/data/location';
import { usePlaces } from '@/data/placesStore';
import { sectorsOf } from '@/data/sectors';
import { localizePlace, useCategory, useI18n } from '@/i18n';
import { colors, spacing } from '@/theme';

type Near = { status: 'idle' } | { status: 'loading' } | { status: 'ok'; lat: number; lng: number } | { status: 'denied' } | { status: 'error' };

// Listado de una categoría (pantallas 3–7) con filtros por sector, "Abierto ahora" y "Cerca de mí" (tareas 4.2, 4.4 y 4.5).
export default function CategoryScreen() {
  const router = useRouter();
  const { key } = useLocalSearchParams<{ key: string }>();
  const { places } = usePlaces();
  const { t, lang } = useI18n();
  const category = useCategory(key);
  const [sector, setSector] = useState<string | null>(null);
  const [openNow, setOpenNow] = useState(false);
  const [near, setNear] = useState<Near>({ status: 'idle' });

  const inCategory = useMemo(() => (category ? places.filter((p) => p.category === category.key) : []), [places, category]);
  const sectors = useMemo(() => sectorsOf(inCategory), [inCategory]);

  const items = useMemo(() => {
    const list = inCategory.filter((p) => (sector === null || p.area.trim() === sector) && (!openNow || isOpenAt(p.hours) === true));
    const origin = near.status === 'ok' ? near : null;
    const withDistance = list.map((p) => ({ place: localizePlace(p, lang), km: origin && hasValidLocation(p) ? distanceKm(origin, p) : null }));
    if (origin) withDistance.sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity));
    return withDistance;
  }, [inCategory, sector, openNow, near, lang]);

  if (!category) {
    return (
      <Screen>
        <AppText variant="heading">{t.category.notFound}</AppText>
        <Button label={t.back} onPress={() => router.back()} />
      </Screen>
    );
  }

  const toggleNear = async () => {
    if (near.status === 'ok' || near.status === 'loading') {
      setNear({ status: 'idle' });
      return;
    }
    setNear({ status: 'loading' });
    setNear(await requestLocation());
  };

  const hasHours = inCategory.some((p) => p.hours && p.hours.length > 0);

  return (
    <Screen>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t.back} style={styles.back}>
        <Ionicons name="chevron-back" size={20} color={colors.primary} />
        <AppText style={{ color: colors.primary }}>{t.back}</AppText>
      </Pressable>
      <View style={{ gap: spacing.xs }}>
        <SectionHeader eyebrow={category.label} title={category.title} />
        <AppText>{category.intro}</AppText>
      </View>

      {category.key === 'emergencias' && <EmergencyBar />}

      <Button label={t.category.seeOnMap} icon="map-outline" variant="outline" onPress={() => router.push({ pathname: '/map', params: { category: category.key } })} />

      <View style={{ gap: spacing.xs }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          <Pill label={t.category.nearMe} icon="navigate-outline" active={near.status === 'ok' || near.status === 'loading'} onPress={toggleNear} />
          {hasHours && <Pill label={t.category.openNow} icon="time-outline" active={openNow} onPress={() => setOpenNow((v) => !v)} />}
        </ScrollView>
        {sectors.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            <Pill label={t.category.all} active={sector === null} onPress={() => setSector(null)} />
            {sectors.map((s) => (
              <Pill key={s} label={s} icon="location-outline" active={sector === s} onPress={() => setSector(s)} />
            ))}
          </ScrollView>
        )}
        {near.status === 'loading' && <AppText variant="small">{t.category.locating}</AppText>}
        {near.status === 'denied' && <AppText variant="small" style={{ color: colors.danger }}>{t.category.locationDenied}</AppText>}
        {near.status === 'error' && <AppText variant="small" style={{ color: colors.danger }}>{t.category.locationFailed}</AppText>}
        <AppText variant="small">{t.category.count(items.length)}</AppText>
      </View>

      {items.length === 0 ? (
        <EmptyState message={inCategory.length === 0 ? t.notAvailable : t.category.noMatches} />
      ) : (
        items.map(({ place, km }) => (
          <PlaceCard
            key={place.id}
            place={place}
            extra={km !== null ? t.category.km(km) : undefined}
            onPress={() => router.push({ pathname: '/place/[id]', params: { id: place.id } })}
          />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, alignSelf: 'flex-start' },
  row: { gap: spacing.sm, paddingVertical: spacing.xs },
});
