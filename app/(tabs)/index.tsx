import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Button, CategoryRow, LanguageToggle, PlaceImage, Screen, SectionHeader } from '@/components';
import { usePlaces } from '@/data/placesStore';
import type { Place } from '@/data/types';
import { localizePlace, useCategories, useI18n } from '@/i18n';
import { colors, fonts, radius, shadow, spacing } from '@/theme';

const FEATURED_WIDTH = 220;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, lang } = useI18n();
  const categories = useCategories();
  const { places } = usePlaces();
  const [query, setQuery] = useState('');

  // "Imperdibles" (tarea 3.3): lugares marcados con featured: true
  const featured = useMemo(() => places.filter((p) => p.featured).map((p) => localizePlace(p, lang)), [places, lang]);

  const search = () => router.push({ pathname: '/explore', params: { q: query } });
  const openPlace = (p: Place) => router.push({ pathname: '/place/[id]', params: { id: p.id } });

  return (
    <Screen topInset={false} style={{ paddingHorizontal: 0 }}>
      <ImageBackground source={require('../../assets/hero-background.jpg')} style={[styles.hero, { paddingTop: insets.top + spacing.lg }]}>
        <View style={styles.shade} />
        <View style={styles.lang}>
          <LanguageToggle onDark />
        </View>
        <View style={styles.heroBrand}>
          <Image
            source={require('../../assets/logo-color.png')}
            accessibilityLabel={t.home.logo}
            resizeMode="contain"
            style={styles.logo}
          />
        </View>
        <View style={styles.heroCopy}>
          <SectionHeader eyebrow={t.home.eyebrow} title={t.home.title} eyebrowStyle={{ color: colors.sun }} titleStyle={styles.heroTitle} />
          <AppText style={{ color: colors.white }}>{t.home.subtitle}</AppText>
        </View>
        <View style={styles.search}>
          <Ionicons name="search-outline" size={20} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={search}
            returnKeyType="search"
            placeholder={t.home.searchPlaceholder}
            placeholderTextColor={colors.muted}
            accessibilityLabel={t.home.searchPlaceholder}
            maxFontSizeMultiplier={1.2}
            style={styles.input}
          />
          <Pressable onPress={search} accessibilityRole="button" accessibilityLabel={t.home.search} style={styles.searchBtn}>
            <AppText variant="button">{t.home.search}</AppText>
          </Pressable>
        </View>
      </ImageBackground>

      {featured.length > 0 && (
        <View style={{ gap: spacing.md }}>
          <SectionHeader eyebrow={t.home.featuredEyebrow} title={t.home.featuredTitle} style={{ paddingHorizontal: spacing.lg }} />
          <FlatList
            horizontal
            data={featured}
            keyExtractor={(p) => p.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
            renderItem={({ item }) => (
              <Pressable onPress={() => openPlace(item)} accessibilityRole="button" accessibilityLabel={item.title} style={({ pressed }) => [styles.featured, pressed && { opacity: 0.9 }]}>
                <PlaceImage image={item.image} style={styles.featuredImage} compact />
                <View style={styles.featuredCopy}>
                  <AppText variant="small" numberOfLines={1}>{[item.tag, item.area].filter(Boolean).join(' · ')}</AppText>
                  <AppText variant="heading" numberOfLines={2} style={{ fontSize: 15, lineHeight: 21 }}>{item.title}</AppText>
                </View>
              </Pressable>
            )}
          />
        </View>
      )}

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md }}>
        <AppText variant="eyebrow">{t.home.categories}</AppText>
        {categories.map((c) => (
          <CategoryRow key={c.key} category={c} onPress={() => router.push({ pathname: '/category/[key]', params: { key: c.key } })} />
        ))}
        <Button label={t.home.events} icon="calendar-outline" variant="outline" onPress={() => router.push('/events')} />
        {/* Botón de acceso rápido a emergencias (pantalla Inicio del documento) */}
        <Button label={t.home.emergencies} icon="call-outline" variant="danger" onPress={() => router.push({ pathname: '/category/[key]', params: { key: 'emergencias' } })} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { padding: spacing.lg, paddingTop: spacing.xxl, paddingBottom: spacing.xl, gap: spacing.md, minHeight: 460, overflow: 'hidden' },
  shade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(27,40,92,0.55)' },
  lang: { alignItems: 'flex-end' },
  heroBrand: { alignItems: 'center' },
  logo: { alignSelf: 'center', width: '100%', maxWidth: 288, height: 82 },
  heroCopy: { gap: spacing.sm },
  heroTitle: { color: colors.white, fontSize: 30, lineHeight: 38 },
  search: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.white, borderRadius: radius.md, paddingLeft: spacing.md, paddingRight: 6, paddingVertical: 6, marginTop: spacing.md },
  input: { flex: 1, minWidth: 0, fontFamily: fonts.regular, fontSize: 14, color: colors.ink, paddingVertical: 8 },
  searchBtn: { backgroundColor: colors.primary, borderRadius: radius.sm, paddingHorizontal: 16, paddingVertical: 10, minHeight: 44, justifyContent: 'center' },
  featuredList: { gap: spacing.md, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  featured: { width: FEATURED_WIDTH, backgroundColor: colors.white, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, ...shadow },
  featuredImage: { width: FEATURED_WIDTH, height: 130, backgroundColor: colors.mist },
  featuredCopy: { padding: spacing.md, gap: 2 },
});
