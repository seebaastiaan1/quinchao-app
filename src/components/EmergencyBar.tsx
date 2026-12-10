import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import { callPlace, EMERGENCY_NUMBERS } from '@/data/actions';
import { useI18n } from '@/i18n';
import { colors, fonts, radius, spacing } from '@/theme';
import { AppText } from './AppText';

// Barra con los números de emergencia de Chile y llamada directa con confirmación (tareas 8.1 y 8.3).
export function EmergencyBar() {
  const { t } = useI18n();
  return (
    <View style={styles.box}>
      <View>
        <AppText variant="heading" style={{ color: colors.danger }}>{t.emergency.barTitle}</AppText>
        <AppText variant="small">{t.emergency.barHint}</AppText>
      </View>
      <View style={styles.grid}>
        {EMERGENCY_NUMBERS.map((e) => {
          const name = t.emergency.services[e.key];
          return (
            <Pressable
              key={e.number}
              onPress={() => callPlace(e.number, name)}
              accessibilityRole="button"
              accessibilityLabel={`${t.emergency.call} ${e.number} · ${name}`}
              style={({ pressed }) => [styles.item, pressed && { opacity: 0.85 }]}
            >
              <Ionicons name={e.icon} size={20} color={colors.white} />
              <AppText style={styles.number}>{e.number}</AppText>
              <AppText variant="small" style={styles.name} numberOfLines={2}>{name}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.danger, backgroundColor: colors.white },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: { flexBasis: '47%', flexGrow: 1, minHeight: 88, alignItems: 'center', justifyContent: 'center', gap: 2, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.danger },
  number: { fontFamily: fonts.bold, fontSize: 22, color: colors.white },
  name: { color: colors.white, textAlign: 'center' },
});
