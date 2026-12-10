import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Screen, SectionHeader, WeatherCard } from '@/components';
import { openExternal } from '@/data/actions';
import { getArticle } from '@/data/info';
import { useI18n } from '@/i18n';
import { colors, fonts, radius, spacing } from '@/theme';

// "Leer más" de Información útil (tarea 7.2)
export default function InfoArticleScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { t, lang } = useI18n();
  const article = getArticle(slug);

  if (!article) {
    return (
      <Screen>
        <AppText variant="heading">{t.info.notFound}</AppText>
        <Button label={t.back} onPress={() => router.back()} />
      </Screen>
    );
  }

  const text = article[lang];
  return (
    <Screen>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t.back} style={styles.back}>
        <Ionicons name="chevron-back" size={20} color={colors.primary} />
        <AppText style={{ color: colors.primary }}>{t.back}</AppText>
      </Pressable>

      <View style={styles.icon}>
        <Ionicons name={article.icon} size={30} color={colors.primary} />
      </View>
      <SectionHeader eyebrow={t.info.title} title={text.title} />
      <AppText>{text.summary}</AppText>

      {article.widget === 'weather' && <WeatherCard />}

      {text.sections.map((section) => (
        <View key={section.heading} style={styles.section}>
          <AppText variant="heading">{section.heading}</AppText>
          {section.body && <AppText>{section.body}</AppText>}
          {section.bullets?.map((b) => (
            <View key={b} style={styles.bullet}>
              <View style={styles.dot} />
              <AppText style={{ flex: 1 }}>{b}</AppText>
            </View>
          ))}
        </View>
      ))}

      {article.links && article.links.length > 0 && (
        <View style={styles.section}>
          <AppText variant="eyebrow">{t.info.sources}</AppText>
          {article.links.map((link) => (
            <Pressable key={link.url} onPress={() => openExternal(link.url)} accessibilityRole="link" accessibilityLabel={link[lang]} style={styles.link}>
              <Ionicons name="open-outline" size={16} color={colors.primary} />
              <AppText style={styles.linkText}>{link[lang]}</AppText>
            </Pressable>
          ))}
        </View>
      )}

      <AppText variant="small">{t.info.lastReviewed}</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, alignSelf: 'flex-start' },
  icon: { width: 56, height: 56, borderRadius: radius.md, backgroundColor: colors.sea, alignItems: 'center', justifyContent: 'center' },
  section: { gap: spacing.sm },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.turquoise, marginTop: 9 },
  link: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 44 },
  linkText: { fontFamily: fonts.semibold, color: colors.primary, flex: 1 },
});
