import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BookCard from '../../components/BookCard';
import { useRootStore } from '../../viewmodels/RootStore';

export default function Categories() {
  const { books, favorites, toggleFavorite, visitBook } = useRootStore();
  const categories = Array.from(new Set(books.map((b) => b.category)));

  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingHorizontal: '4%', paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Categorías</Text>
      {categories.map((cat) => (
        <View key={cat} style={{ marginBottom: 18 }}>
          <Text style={styles.categoryTitle}>{cat}</Text>
          {books.filter((b) => b.category === cat).map((book) => (
            <BookCard key={book.id} book={book} isFavorite={favorites.includes(book.id)} onToggleFavorite={toggleFavorite} onPress={(id) => visitBook(id)} />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f5f5f5', flex: 1 },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 12, paddingHorizontal: 0 },
  categoryTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 }
});
