import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { View, type ColorValue } from 'react-native';
import { EmergencyFab } from '@/components';
import type { IconName } from '@/data/types';
import { useI18n } from '@/i18n';
import { colors, fonts } from '@/theme';

const tab = (title: string, icon: IconName) => ({
  title,
  // Desde SDK 58 el color puede llegar como ColorValue (incluye null): se usa el gris de inactivo como respaldo
  tabBarIcon: ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={icon} size={size} color={typeof color === 'string' ? color : colors.muted} />
  ),
});

export default function TabsLayout() {
  const { t } = useI18n();
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
          tabBarStyle: { borderTopColor: colors.line, backgroundColor: colors.white },
        }}
      >
        <Tabs.Screen name="index" options={tab(t.tabs.home, 'compass-outline')} />
        <Tabs.Screen name="explore" options={tab(t.tabs.explore, 'search-outline')} />
        <Tabs.Screen name="map" options={tab(t.tabs.map, 'map-outline')} />
        <Tabs.Screen name="info" options={tab(t.tabs.info, 'information-circle-outline')} />
      </Tabs>
      {/* Botón rojo de emergencias visible en todas las pestañas (tarea 8.2) */}
      <EmergencyFab />
    </View>
  );
}
