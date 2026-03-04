import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useRootStore } from '../../viewmodels/RootStore';
import EventCard from '../../components/EventCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Events() {
  const { events, reservedEvents, registerForEvent } = useRootStore();

  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Eventos y Actividades</Text>
      {events.map((e) => (
        <EventCard key={e.id} event={e} isRegistered={reservedEvents.includes(e.id)} onRegister={registerForEvent} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f5f5f5', flex: 1 },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 }
});
