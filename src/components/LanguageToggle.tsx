import { Pressable, StyleSheet, View } from 'react-native';
import { useI18n, type Lang } from '@/i18n';
import { colors, fonts, radius } from '@/theme';
import { AppText } from './AppText';

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'es', label: 'ES', name: 'Español' },
  { lang: 'en', label: 'EN', name: 'English' },
];

// Selector de idioma español / inglés. `onDark` para usarlo sobre la foto de Inicio.
export function LanguageToggle({ onDark }: { onDark?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <View style={[styles.box, onDark && styles.boxDark]} accessibilityRole="radiogroup" accessibilityLabel={t.langToggle}>
      {OPTIONS.map((o) => {
        const active = o.lang === lang;
        return (
          <Pressable
            key={o.lang}
            onPress={() => setLang(o.lang)}
            accessibilityRole="radio"
            accessibilityLabel={o.name}
            accessibilityState={{ checked: active }}
            style={[styles.option, active && styles.active]}
          >
            <AppText style={[styles.text, { color: active ? colors.white : onDark ? colors.white : colors.muted }]}>{o.label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignSelf: 'flex-start', borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, padding: 2 },
  boxDark: { borderColor: 'rgba(255,255,255,0.6)', backgroundColor: 'rgba(27,40,92,0.35)' },
  option: { minWidth: 44, minHeight: 36, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill },
  active: { backgroundColor: colors.primary },
  text: { fontFamily: fonts.semibold, fontSize: 13 },
});
