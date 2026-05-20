import { ScrollView, Text, View } from 'react-native';
import { Book } from '../models/types';
import BookCard from './BookCard';

type Props = {
  insetsTop: number;
  favBooks: Book[];
  onToggleFavorite: (id: string) => void;
  onVisitBook: (id: string) => void;
};

export default function FavoritesScreen({
  insetsTop,
  favBooks,
  onToggleFavorite,
  onVisitBook,
}: Props) {
  return (
    <View className="flex-1 bg-slate-50">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingTop: 16 + insetsTop,
          paddingBottom: 110,
        }}
      >
        <View className="mx-auto w-full max-w-4xl rounded-[32px] border border-slate-200 bg-white px-6 py-6 shadow-sm">
          <Text className="mb-6 text-3xl font-semibold text-slate-900 text-center">❤️ Libros Favoritos</Text>

          {favBooks.length === 0 ? (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8">
              <Text className="text-base text-slate-600 text-center">📭 No has marcado libros como favoritos.</Text>
            </View>
          ) : (
            favBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite
                onToggleFavorite={onToggleFavorite}
                onPress={onVisitBook}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
