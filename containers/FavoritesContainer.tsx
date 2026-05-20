import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FavoritesScreen from '../components/FavoritesScreen';
import { useRootStore } from './RootStore';

export default function FavoritesContainer() {
  const { books, favorites, toggleFavorite, visitBook } = useRootStore();
  const insets = useSafeAreaInsets();
  const favBooks = books.filter((book) => favorites.some(f => f.bookId === book.id));

  return (
    <FavoritesScreen
      insetsTop={insets.top}
      favBooks={favBooks}
      onToggleFavorite={toggleFavorite}
      onVisitBook={visitBook}
    />
  );
}
