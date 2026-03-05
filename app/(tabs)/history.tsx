import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRootStore } from '../../viewmodels/RootStore';

export default function History() {
  const { history, books } = useRootStore();

  const totalVisited = history.length;
  const visitedThisWeek = history.filter((h) => {
    const then = new Date(h.visitedAt);
    const now = new Date();
    const diff = (now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  const categoryMostVisited = useMemo(() => {
    const map: Record<string, number> = {};
    history.forEach((h) => {
      const b = books.find((x) => x.id === h.bookId);
      if (!b) return;
      map[b.category] = (map[b.category] || 0) + 1;
    });
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] ?? '—';
  }, [history, books]);

  const insets = useSafeAreaInsets();

  return (
  <ScrollView style={styles.container} contentContainerStyle={{ paddingHorizontal: '4%', paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Historial</Text>
      <Text>Total visitados: {totalVisited}</Text>
      <Text>Visitados esta semana: {visitedThisWeek}</Text>
      <Text>Categoría más visitada: {categoryMostVisited}</Text>

      <Text style={{ marginTop: 12, fontWeight: '600' }}>Historial de libros visitados:</Text>
      {history.map((h, idx) => {
        const b = books.find((x) => x.id === h.bookId);
        return <Text key={idx}>{b ? b.title : h.bookId} — {new Date(h.visitedAt).toLocaleString()}</Text>;
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { backgroundColor: '#f5f5f5', flex: 1 }, heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 } });
