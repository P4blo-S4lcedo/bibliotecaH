import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, useColorScheme } from 'react-native';
import { Colors } from '../../constants/theme';

export default function TabsLayout() {
  const colorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  const tint = Colors[colorScheme].tabIconSelected;
  const inactive = Colors[colorScheme].tabIconDefault;

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tint,
        tabBarInactiveTintColor: inactive,
        tabBarStyle: {
          position: 'absolute',
          left: '2%',
          right: '2%',
          bottom: '2%',
          height: 64,
          borderRadius: 14,
          backgroundColor: Colors[colorScheme].background,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 5,
          paddingBottom: Platform.OS === 'web' ? 12 : 8,
        },
        tabBarLabelStyle: { fontSize: 12, paddingBottom: 6 },
        tabBarIcon: ({ color, size }) => {
          let name = 'ellipse';
          const r = (route.name || '').toLowerCase();
          if (r.includes('index') || r === 'index') name = 'book';
          else if (r.includes('categories')) name = 'list';
          else if (r.includes('events')) name = 'calendar';
          else if (r.includes('favorites')) name = 'heart';
          else if (r.includes('reservations')) name = 'checkmark-circle';
          else if (r.includes('history')) name = 'time';
          else if (r.includes('profile')) name = 'person';
          return <Ionicons name={name as any} size={20} color={color} />;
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
