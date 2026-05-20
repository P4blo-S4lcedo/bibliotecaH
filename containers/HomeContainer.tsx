import { useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../components/HomeScreen';
import { useRootStore } from './RootStore';

export default function HomeContainer() {
  const {
    books,
    favorites,
    toggleFavorite,
    visitBook,
    updateBook,
    deleteBook,
    createBook,
    categories: availableCategories,
  } = useRootStore();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const getCategoryLabel = (category: string | { name?: string } | null | undefined) =>
    typeof category === 'string'
      ? category
      : category?.name ?? 'Sin categoría';

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const bookCategory = getCategoryLabel(b.category);

      if (query && !b.title.toLowerCase().includes(query.toLowerCase())) return false;
      if (filterType && b.type !== filterType) return false;
      if (filterCategory && bookCategory !== filterCategory) return false;
      return true;
    });
  }, [books, query, filterType, filterCategory]);

  const types = Array.from(new Set(books.map((b) => b.type)));
  const categories = Array.from(
    new Set(books.map((b) => getCategoryLabel(b.category)))
  );

  return (
    <HomeScreen
      insetsTop={insets.top}
      query={query}
      filterType={filterType}
      filterCategory={filterCategory}
      filtered={filtered}
      types={types}
      categories={categories}
      availableCategories={availableCategories}
      favorites={favorites}
      onQueryChange={setQuery}
      onFilterTypeChange={setFilterType}
      onFilterCategoryChange={setFilterCategory}
      onToggleFavorite={toggleFavorite}
      onVisitBook={visitBook}
      onCreateBook={createBook}
      onUpdateBook={updateBook}
      onDeleteBook={deleteBook}
    />
  );
}
