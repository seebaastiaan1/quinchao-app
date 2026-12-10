import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, LanguageToggle, OfflineCard, Screen, WeatherCard } from '@/components';
import { articles } from '@/data/info';
import { useI18n } from '@/i18n';
import { colors, fonts, radius, spacing } from '@/theme';

// Pantalla 10 del inventario: información relevante para residentes y visitantes.
export default function InfoScreen() {
  const router = useRouter();
  const { t, lang } = useI18n();
  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="eyebrow" style={{ color: colors.sun }}>{t.info.eyebrow}</AppText>
        <AppText variant="title" style={{ color: colors.white }}>{t.info.title}</AppText>
        <AppText style={{ color: colors.sea }}>{t.info.subtitle}</AppText>
      </View>

      <View style={styles.lang}>
        <Ionicons name="language-outline" size={20} color={colors.primary} />
        <AppText variant="heading" style={{ flex: 1 }}>{t.langLabel}</AppText>
        <LanguageToggle />
      </View>

      <WeatherCard />

      {articles.map((article, i) => {
        const text = article[lang];
        return (
          <Pressable
            key={article.slug}
            onPress={() => router.push({ pathname: '/info/[slug]', params: { slug: article.slug } })}
            accessibilityRole="button"
            accessibilityLabel={`${text.title}. ${t.info.readMore}`}
            style={({ pressed }) => [styles.card, pressed && { backgroundColor: colors.sea }]}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Ionicons name={article.icon} size={26} color={colors.primary} />
              <AppText variant="small">{String(i + 1).padStart(2, '0')}</AppText>
            </View>
            <AppText variant="heading">{text.title}</AppText>
            <AppText variant="small">{text.summary}</AppText>
            <View style={styles.more}>
              <AppText style={styles.moreText}>{t.info.readMore}</AppText>
              <Ionicons name="arrow-forward" size={14} color={colors.primary} />
            </View>
          </Pressable>
        );
      })}

      <OfflineCard />

      <Button label={t.info.emergencies} icon="call-outline" variant="danger" onPress={() => router.push({ pathname: '/category/[key]', params: { key: 'emergencias' } })} />

      {/* Acceso discreto al modo administración (RF-04), protegido con PIN */}
      <Pressable onPress={() => router.push('/admin')} accessibilityRole="link" accessibilityLabel={t.info.admin} style={styles.admin}>
        <Ionicons name="settings-outline" size={14} color={colors.muted} />
        <AppText variant="small">{t.info.admin}</AppText>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.navy, borderRadius: radius.lg, padding: spacing.xl, gap: spacing.xs },
  lang: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.md },
  card: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.xs, backgroundColor: colors.white },
  more: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs },
  moreText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary },
  admin: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
});
