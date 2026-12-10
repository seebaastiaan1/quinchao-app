import { useState } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useI18n } from '@/i18n';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';
import { PlaceImage } from './PlaceImage';

const HEIGHT = 220;

// Galería horizontal deslizable (tarea 5.1). Con una sola foto se muestra como imagen fija.
export function PhotoGallery({ images }: { images: (string | number | null | undefined)[] }) {
  const { t } = useI18n();
  const { width: screen } = useWindowDimensions();
  const width = screen - spacing.lg * 2;
  const [index, setIndex] = useState(0);
  const list = images.length > 0 ? images : [null];

  if (list.length === 1) return <PlaceImage image={list[0]} style={[styles.image, { width }]} />;

  return (
    <View>
      <FlatList
        horizontal
        pagingEnabled
        data={list}
        keyExtractor={(_, i) => String(i)}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item, index: i }) => (
          <View accessible accessibilityLabel={t.place.photo(i + 1, list.length)}>
            <PlaceImage image={item} style={[styles.image, { width }]} />
          </View>
        )}
        style={{ borderRadius: radius.lg }}
      />
      <View style={styles.counter}>
        <AppText variant="small" style={{ color: colors.white }}>{index + 1} / {list.length}</AppText>
      </View>
      <View style={styles.dots}>
        {list.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { height: HEIGHT, borderRadius: radius.lg, backgroundColor: colors.mist },
  counter: { position: 'absolute', top: spacing.md, right: spacing.md, backgroundColor: colors.deep, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 2 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.line },
  dotActive: { backgroundColor: colors.primary, width: 18 },
});
