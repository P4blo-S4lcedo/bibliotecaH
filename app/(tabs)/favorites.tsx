import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BookCard from '../../components/BookCard';
import { useRootStore } from '../../viewmodels/RootStore';

export default function Favorites() {
  const { books, favorites, toggleFavorite, visitBook } = useRootStore();
  const favBooks = books.filter((b) => favorites.includes(b.id));

  const insets = useSafeAreaInsets();

    return (
      <ScrollView style={styles.container} contentContainerStyle={{ paddingHorizontal: '4%', paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Favoritos</Text>
      {favBooks.length === 0 ? <Text>No has marcado libros como favoritos.</Text> : favBooks.map((b) => (
        <BookCard key={b.id} book={b} isFavorite onToggleFavorite={toggleFavorite} onPress={(id) => visitBook(id)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { backgroundColor: '#f5f5f5', flex: 1 }, heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 } });
