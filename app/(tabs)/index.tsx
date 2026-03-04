import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BookCard from '../../components/BookCard';
import { useRootStore } from '../../viewmodels/RootStore';

export default function Home() {
  const { books, favorites, toggleFavorite, visitBook, user } = useRootStore();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const filtered = useMemo(() => {
    return books.filter((b) => {
      if (query && !b.title.toLowerCase().includes(query.toLowerCase())) return false;
      if (filterType && b.type !== filterType) return false;
      if (filterCategory && b.category !== filterCategory) return false;
      return true;
    });
  }, [books, query, filterType, filterCategory]);

  // se podrían usar para mostrar filtros dinámicos
  const types = Array.from(new Set(books.map((b) => b.type)));
  const categories = Array.from(new Set(books.map((b) => b.category)));

  useEffect(() => {
    // si no hay usuario, redirigir a login
    if (!user) {
      router.replace('/login');
    }
  }, [user]);

  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Catálogo</Text>
      <TextInput placeholder="Buscar por nombre..." value={query} onChangeText={setQuery} style={styles.input} />

      <View style={styles.row}>
        <TextInput placeholder="Filtro tipo (ej: Ficción)" value={filterType} onChangeText={setFilterType} style={[styles.input, { flex: 1 }]} />
        <TextInput placeholder="Filtro categoría" value={filterCategory} onChangeText={setFilterCategory} style={[styles.input, { flex: 1, marginLeft: 8 }]} />
      </View>

      <Text style={styles.sub}>Resultados: {filtered.length}</Text>

      {filtered.map((book) => (
        <BookCard key={book.id} book={book} isFavorite={favorites.includes(book.id)} onToggleFavorite={toggleFavorite} onPress={(id) => visitBook(id)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f5f5f5', flex: 1 },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 10 },
  row: { flexDirection: 'row' },
  sub: { marginVertical: 8, color: '#444' }
});
