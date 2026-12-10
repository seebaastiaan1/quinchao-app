import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import type { IconName } from '@/data/types';
import { useI18n, type Strings } from '@/i18n';
import { useOffline, type OfflineMessage } from '@/offline';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';
import { Button } from './Button';

const formatSize = (bytes: number): string => (bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
const formatDate = (iso: string, at: string): string => {
  const d = new Date(iso);
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()} ${at} ${two(d.getHours())}:${two(d.getMinutes())}`;
};

const messageText = (m: OfflineMessage, t: Strings['offline']['messages']): string => (m.key === 'partial' ? t.partial(m.failed, m.total) : t[m.key]);

function Line({ icon, color, text }: { icon: IconName; color: string; text: string }) {
  return (
    <View style={styles.line}>
      <Ionicons name={icon} size={16} color={color} />
      <AppText variant="small" style={{ flex: 1 }}>{text}</AppText>
    </View>
  );
}

// Tarjeta de la pestaña Información: estado de la copia sin conexión, qué incluye y acciones (descargar / actualizar / eliminar).
export function OfflineCard() {
  const { supported, isOnline, status, progress, manifest, message, download, remove } = useOffline();
  const ready = status === 'ready';
  const { t: all } = useI18n();
  const t = all.offline;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name={ready ? 'cloud-done-outline' : 'cloud-download-outline'} size={26} color={ready ? colors.green : colors.primary} />
        <View style={{ flex: 1 }}>
          <AppText variant="eyebrow">{t.eyebrow}</AppText>
          <AppText variant="heading">{supported ? t.titles[status] : t.webTitle}</AppText>
        </View>
      </View>

      {!supported && <AppText variant="small">{t.webText}</AppText>}
      {supported && status === 'none' && (
        <AppText variant="small">
          {isOnline ? t.noneOnline : t.noneOffline}
        </AppText>
      )}
      {supported && status === 'downloading' && <AppText variant="small">{t.progress(progress.done, progress.total)}</AppText>}
      {supported && manifest && status !== 'downloading' && (
        <AppText variant="small">
          {t.copyInfo(formatDate(manifest.savedAt, t.dateAt), Object.keys(manifest.files).length, formatSize(manifest.bytes))}
        </AppText>
      )}
      {message && <AppText variant="small" style={{ color: colors.navy }}>{messageText(message, t.messages)}</AppText>}

      <View style={styles.list}>
        {t.always.map((s) => <Line key={s} icon="checkmark-circle-outline" color={colors.green} text={`${s} · ${t.alwaysSuffix}`} />)}
        {t.withCopy.map((s) => <Line key={s} icon="download-outline" color={colors.primary} text={`${s} · ${t.withCopySuffix}`} />)}
        {t.never.map((s) => <Line key={s} icon="wifi-outline" color={colors.muted} text={`${s} · ${t.neverSuffix}`} />)}
      </View>

      {supported && (status === 'none' || status === 'outdated') && (
        <Button label={status === 'none' ? t.download : t.update} icon="cloud-download-outline" onPress={download} />
      )}
      {supported && ready && <Button label={t.redownload} icon="refresh-outline" variant="outline" onPress={download} />}
      {supported && manifest && status !== 'downloading' && <Button label={t.remove} icon="trash-outline" variant="outline" onPress={remove} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md, backgroundColor: colors.mist },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  list: { gap: spacing.xs },
  line: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
});
