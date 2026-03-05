import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRootStore } from '../../viewmodels/RootStore';

export default function Reservations() {
  const { events, reservedEvents } = useRootStore();
  const my = events.filter((e) => reservedEvents.includes(e.id));
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingHorizontal: '4%', paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Reservas / Inscripciones</Text>
      {my.length === 0 ? <Text>No estás inscrito en eventos.</Text> : my.map((e) => (
        <Text key={e.id} style={styles.event}>{e.name} — {e.date} {e.time}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { backgroundColor: '#f5f5f5', flex: 1 }, heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 }, event: { marginBottom: 10 } });
