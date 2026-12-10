import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import type { IconName } from '@/data/types';
import { useWeather, weatherIcon, weatherLabel } from '@/data/weather';
import { useI18n } from '@/i18n';
import { useOffline } from '@/offline';
import { colors, fonts, radius, spacing } from '@/theme';
import { AppText } from './AppText';
import { Button } from './Button';

// Clima actual y pronóstico de 5 días en Achao (Open-Meteo). Sin conexión muestra el último pronóstico guardado.
export function WeatherCard() {
  const { t, lang, locale } = useI18n();
  const { isOnline } = useOffline();
  const { weather, loading, error, retry } = useWeather(isOnline);

  const dayName = (date: string, i: number) =>
    i === 0 ? t.weather.today : new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(`${date}T12:00:00`)).replace('.', '');
  const updated = weather ? new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(weather.fetchedAt)) : '';

  return (
    <View style={styles.card} accessibilityLabel={t.weather.eyebrow}>
      <AppText variant="eyebrow" style={{ color: colors.sun }}>{t.weather.eyebrow}</AppText>

      {!weather && loading && <AppText style={styles.light}>{t.weather.loading}</AppText>}
      {!weather && !loading && error && (
        <View style={{ gap: spacing.sm }}>
          <AppText style={styles.light}>{isOnline ? t.weather.error : t.weather.offline}</AppText>
          {isOnline && <Button label={t.weather.retry} icon="refresh-outline" variant="outline" onPress={retry} />}
        </View>
      )}

      {weather && (
        <>
          <View style={styles.now}>
            <Ionicons name={weatherIcon(weather.current.code, weather.current.isDay)} size={48} color={colors.white} />
            <View style={{ flex: 1 }}>
              <AppText style={styles.temp}>{weather.current.temp}°C</AppText>
              <AppText style={styles.light}>{weatherLabel(weather.current.code, lang)}</AppText>
            </View>
          </View>
          <View style={styles.metrics}>
            <Metric icon="thermometer-outline" text={t.weather.feelsLike(weather.current.feels)} />
            <Metric icon="flag-outline" text={t.weather.wind(weather.current.wind)} />
            <Metric icon="water-outline" text={t.weather.humidity(weather.current.humidity)} />
            {weather.days[0] && <Metric icon="sunny-outline" text={`${t.weather.sunrise} ${weather.days[0].sunrise} · ${t.weather.sunset} ${weather.days[0].sunset}`} />}
          </View>

          <View style={styles.days}>
            {weather.days.map((d, i) => (
              <View key={d.date} style={styles.day} accessible accessibilityLabel={`${dayName(d.date, i)}: ${weatherLabel(d.code, lang)}, ${d.min}° / ${d.max}°`}>
                <AppText variant="small" style={[styles.light, styles.dayName]}>{dayName(d.date, i)}</AppText>
                <Ionicons name={weatherIcon(d.code)} size={22} color={colors.white} />
                <AppText style={styles.dayTemp}>{d.max}°</AppText>
                <AppText variant="small" style={styles.light}>{d.min}°</AppText>
                {d.rain !== null && <AppText variant="small" style={styles.rain}>{d.rain}%</AppText>}
              </View>
            ))}
          </View>

          <AppText variant="small" style={styles.light}>
            {!isOnline ? `${t.weather.offline} ` : ''}{t.weather.updated(updated)} · {t.weather.source}
          </AppText>
        </>
      )}
    </View>
  );
}

function Metric({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.metric}>
      <Ionicons name={icon} size={14} color={colors.sea} />
      <AppText variant="small" style={styles.light}>{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  now: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  temp: { fontFamily: fonts.bold, fontSize: 34, lineHeight: 42, color: colors.white },
  light: { color: colors.sea },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md, rowGap: spacing.xs },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  days: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.navy, paddingTop: spacing.md },
  day: { alignItems: 'center', gap: 2, flex: 1 },
  dayName: { textTransform: 'capitalize' },
  dayTemp: { fontFamily: fonts.semibold, fontSize: 15, color: colors.white },
  rain: { color: colors.sun },
});
