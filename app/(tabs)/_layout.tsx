import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform, useColorScheme } from 'react-native';

export default function TabsLayout() {
  const isDark = useColorScheme() === 'dark';

  const colors = {
    active: isDark ? '#ffffff' : '#0a7ea4',
    inactive: isDark ? '#8e8e93' : '#8a8a8a',
    bg: isDark ? '#121212' : '#ffffff',
  };

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.active,
        tabBarInactiveTintColor: colors.inactive,

        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 16,
          height: 70,
          borderRadius: 20,

          backgroundColor: colors.bg,

          borderTopWidth: 0,

          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },

          elevation: 10,
          paddingBottom: Platform.OS === 'web' ? 10 : 8,
          paddingTop: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ color }) => {
          const r = route.name;

          const icons: Record<string, any> = {
            index: 'book',
            categories: 'list',
            events: 'calendar',
            favorites: 'heart',
            reservations: 'checkmark-circle',
            history: 'time',
            profile: 'person',
          };

          return (
            <Ionicons
              name={icons[r] ?? 'ellipse'}
              size={20}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="categories" options={{ title: 'Categorías' }} />
      <Tabs.Screen name="events" options={{ title: 'Eventos' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favoritos' }} />
      <Tabs.Screen name="reservations" options={{ title: 'Reservas' }} />
      <Tabs.Screen name="history" options={{ title: 'Historial' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}