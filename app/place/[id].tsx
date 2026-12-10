import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, PhotoGallery, Screen } from '@/components';
import { callPlace, instagramUrl, openDirections, openExternal, sharePlace, whatsappUrl } from '@/data/actions';
import { cleanPhone, cleanText, hasValidLocation } from '@/data/availability';
import { formatHours, isOpenAt } from '@/data/hours';
import { usePlace, usePlaces } from '@/data/placesStore';
import type { IconName } from '@/data/types';
import { useI18n, useLocalizedPlace } from '@/i18n';
import { useOffline } from '@/offline';
import { colors, fonts, radius, spacing } from '@/theme';

// Detalle y contacto de un lugar (pantallas 8 y 10 del inventario, tareas 5.1–5.4)
export default function PlaceScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { ready } = usePlaces();
  const place = useLocalizedPlace(usePlace(id));
  const { isOnline } = useOffline();
  const { t } = useI18n();

  if (!place && !ready) return <Screen>{null}</Screen>;

  if (!place) {
    return (
      <Screen>
        <AppText variant="heading">{t.place.notFound}</AppText>
        <Button label={t.back} onPress={() => router.back()} />
      </Screen>
    );
  }

  const tag = cleanText(place.tag);
  const area = cleanText(place.area);
  const title = cleanText(place.title) ?? t.notAvailable;
  const note = cleanText(place.note);
  const description = cleanText(place.description);
  const address = cleanText(place.address);
  const phone = cleanPhone(place.phone);
  const locationConfirmed = hasValidLocation(place);
  const open = isOpenAt(place.hours);
  const hoursLines = place.hours?.length ? formatHours(place.hours, { days: t.days, allDay: t.hours.allDay, everyDay: t.hours.daily, to: t.hours.to }) : [];
  const gallery = place.images?.length ? place.images : [place.image];

  const contact = place.contact ?? {};
  const contactLinks: { icon: IconName; label: string; value: string; url: string }[] = [];
  if (contact.whatsapp) contactLinks.push({ icon: 'logo-whatsapp', label: t.place.whatsapp, value: `+${contact.whatsapp}`, url: whatsappUrl(contact.whatsapp) });
  if (contact.email) contactLinks.push({ icon: 'mail-outline', label: t.place.email, value: contact.email, url: `mailto:${contact.email}` });
  if (contact.website) contactLinks.push({ icon: 'globe-outline', label: t.place.website, value: contact.website.replace(/^https?:\/\//, ''), url: contact.website });
  if (contact.instagram) contactLinks.push({ icon: 'logo-instagram', label: t.place.instagram, value: `@${contact.instagram}`, url: instagramUrl(contact.instagram) });

  const details = place.details ?? {};
  const detailRows: { icon: IconName; label: string; value: string }[] = [];
  if (details.price) detailRows.push({ icon: 'cash-outline', label: t.place.price, value: details.price });
  if (details.entry) detailRows.push({ icon: 'ticket-outline', label: t.place.entry, value: details.entry });
  if (details.tips) detailRows.push({ icon: 'bulb-outline', label: t.place.tips, value: details.tips });

  return (
    <Screen>
      <View style={styles.backRow}>
        <Button label={t.back} icon="chevron-back-outline" variant="outline" onPress={() => router.back()} />
      </View>

      <PhotoGallery images={gallery} />

      <View style={{ gap: spacing.xs }}>
        {(tag || area) && <AppText variant="eyebrow">{[tag, area].filter(Boolean).join(' · ')}</AppText>}
        <AppText variant="title">{title}</AppText>
        {open !== null && (
          <View style={styles.row}>
            <View style={[styles.dot, { backgroundColor: open ? colors.green : colors.danger }]} />
            <AppText style={{ fontFamily: fonts.medium, color: open ? colors.green : colors.danger }}>{open ? t.place.openNow : t.place.closedNow}</AppText>
          </View>
        )}
      </View>

      <View style={{ gap: spacing.sm }}>
        {locationConfirmed && address ? (
          <View style={styles.row}>
            <Ionicons name="location-outline" size={18} color={colors.turquoise} />
            <AppText style={{ flex: 1 }}>{address}</AppText>
          </View>
        ) : !locationConfirmed ? (
          <View style={[styles.row, styles.unconfirmed]}>
            <Ionicons name="location-outline" size={18} color={colors.danger} />
            <AppText style={{ flex: 1, color: colors.danger }}>{t.place.unconfirmed}</AppText>
          </View>
        ) : null}
        {note && (
          <View style={styles.row}>
            <Ionicons name="time-outline" size={18} color={colors.turquoise} />
            <AppText style={{ flex: 1 }}>{note}</AppText>
          </View>
        )}
      </View>

      <AppText>{description ?? t.notAvailable}</AppText>

      <View style={{ gap: spacing.sm }}>
        {phone && <Button label={`${t.place.call} · ${phone}`} icon="call-outline" onPress={() => callPlace(phone, title)} />}
        {locationConfirmed && <Button label={t.place.directions} icon="navigate-outline" variant={phone ? 'outline' : 'primary'} onPress={() => openDirections(place)} />}
        {locationConfirmed && (
          <Button label={t.place.seeOnMap} icon="map-outline" variant="outline" onPress={() => router.push({ pathname: '/map', params: { focus: place.id } })} />
        )}
        <Button label={t.place.share} icon="share-social-outline" variant="outline" onPress={() => sharePlace(place)} />
        {!isOnline && <AppText variant="small">{t.place.offline}{phone ? t.place.offlineCall : ''}</AppText>}
      </View>

      {hoursLines.length > 0 && (
        <View style={styles.box}>
          <AppText variant="eyebrow">{t.place.hours}</AppText>
          {hoursLines.map((line) => (
            <View key={line} style={styles.row}>
              <Ionicons name="calendar-outline" size={16} color={colors.turquoise} />
              <AppText style={{ flex: 1 }}>{line}</AppText>
            </View>
          ))}
        </View>
      )}

      <View style={styles.box}>
        <AppText variant="eyebrow">{t.place.contact}</AppText>
        {phone && (
          <Pressable onPress={() => callPlace(phone, title)} accessibilityRole="button" accessibilityLabel={`${t.place.call} ${phone}`} style={styles.link}>
            <Ionicons name="call-outline" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <AppText variant="small">{t.place.call}</AppText>
              <AppText style={styles.linkText}>{phone}</AppText>
            </View>
          </Pressable>
        )}
        {contactLinks.map((c) => (
          <Pressable key={c.url} onPress={() => openExternal(c.url)} accessibilityRole="link" accessibilityLabel={`${c.label}: ${c.value}`} style={styles.link}>
            <Ionicons name={c.icon} size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <AppText variant="small">{c.label}</AppText>
              <AppText style={styles.linkText} numberOfLines={1}>{c.value}</AppText>
            </View>
            <Ionicons name="open-outline" size={16} color={colors.muted} />
          </Pressable>
        ))}
        {!phone && contactLinks.length === 0 && <AppText variant="small">{t.place.noContact}</AppText>}
      </View>

      {/* Datos útiles (tarea 5.4): solo si existe alguno */}
      {detailRows.length > 0 && (
        <View style={styles.box}>
          <AppText variant="eyebrow">{t.place.usefulData}</AppText>
          {detailRows.map((d) => (
            <View key={d.label} style={styles.detail}>
              <Ionicons name={d.icon} size={18} color={colors.turquoise} />
              <View style={{ flex: 1 }}>
                <AppText variant="small">{d.label}</AppText>
                <AppText>{d.value}</AppText>
              </View>
            </View>
          ))}
        </View>
      )}

      {place.demo && (
        <View style={[styles.row, styles.demo]}>
          <Ionicons name="information-circle-outline" size={16} color={colors.muted} />
          <AppText variant="small" style={{ flex: 1 }}>{t.place.demo}</AppText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  backRow: { alignSelf: 'flex-start' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5 },
  unconfirmed: { backgroundColor: colors.sea, borderRadius: radius.md, padding: spacing.sm },
  box: { gap: spacing.sm, borderWidth: 1, borderColor: colors.line, borderRadius: radius.lg, padding: spacing.lg, backgroundColor: colors.white },
  link: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48 },
  linkText: { fontFamily: fonts.semibold, color: colors.primary },
  detail: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  demo: { backgroundColor: colors.mist, borderRadius: radius.md, padding: spacing.sm },
});
