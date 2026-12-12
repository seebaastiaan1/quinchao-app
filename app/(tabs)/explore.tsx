import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { AppText, CategoryRow, EmptyState, PlaceCard, Screen, SectionHeader } from '@/components';
import { usePlaces } from '@/data/placesStore';
import { searchPlaces, searchTerms } from '@/data/search';
import { localizePlace, useCategories, useI18n } from '@/i18n';
import { colors, fonts, radius, spacing } from '@/theme';

export default function ExploreScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams<{ q?: string }>();
  const { places } = usePlaces();
  const { t, lang } = useI18n();
  const categories = useCategories();
  const [query, setQuery] = useState(q ?? '');

  useEffect(() => setQuery(q ?? ''), [q]);

  // Ignora mayúsculas, tildes y puntuación (ver src/data/search.ts)
  const hasTerms = searchTerms(query).length > 0;
  const results = useMemo(() => searchPlaces(places, query).map((p) => localizePlace(p, lang)), [places, query, lang]);

  return (
    <Screen>
      <SectionHeader eyebrow={t.explore.eyebrow} title={t.explore.title} />
      <View style={styles.search}>
        <Ionicons name="search-outline" size={20} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t.explore.placeholder}
          placeholderTextColor={colors.muted}
          accessibilityLabel={t.explore.placeholder}
          returnKeyType="search"
          maxFontSizeMultiplier={1.2}
          style={styles.input}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel={t.explore.clear} hitSlop={8} style={styles.clear}>
            <Ionicons name="close-circle" size={20} color={colors.muted} />
          </Pressable>
        )}
      </View>

      {!hasTerms ? (
        categories.length === 0 ? <EmptyState message={t.notAvailable} /> : categories.map((c) => <CategoryRow key={c.key} category={c} onPress={() => router.push({ pathname: '/category/[key]', params: { key: c.key } })} />)
      ) : results.length === 0 ? (
        <View>
          <EmptyState message={t.explore.noResults} />
          <AppText variant="small" style={{ textAlign: 'center' }}>{t.explore.noResultsHint}</AppText>
        </View>
      ) : (
        <>
          <AppText variant="small">{t.explore.results(results.length)}</AppText>
          {results.map((p) => <PlaceCard key={p.id} place={p} onPress={() => router.push({ pathname: '/place/[id]', params: { id: p.id } })} />)}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, paddingHorizontal: spacing.md },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 14, color: colors.ink, paddingVertical: 12 },
  clear: { minWidth: 32, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
