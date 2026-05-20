import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Book, Category, Favorite } from '../models/types';
import BookCard from './BookCard';

type Props = {
  insetsTop: number;
  query: string;
  filterType: string;
  filterCategory: string;
  filtered: Book[];
  types: string[];
  categories: string[];
  availableCategories: Category[];
  favorites: Favorite[];
  onQueryChange: (value: string) => void;
  onFilterTypeChange: (value: string) => void;
  onFilterCategoryChange: (value: string) => void;
  onToggleFavorite: (id: string) => void;
  onVisitBook: (id: string) => void;
  onCreateBook: (book: {
    title: string;
    author: string;
    pages: number;
    category_id: number;
  }) => Promise<Book>;
  onUpdateBook: (id: string, book: Partial<Book>) => void;
  onDeleteBook: (id: string) => void;
};

export default function HomeScreen({
  insetsTop,
  query,
  filterType,
  filterCategory,
  filtered,
  types,
  categories,
  availableCategories,
  favorites,
  onQueryChange,
  onFilterTypeChange,
  onFilterCategoryChange,
  onToggleFavorite,
  onVisitBook,
  onCreateBook,
  onUpdateBook,
  onDeleteBook,
}: Props) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newPages, setNewPages] = useState('');
  const [newCategoryId, setNewCategoryId] = useState<number | null>(
    availableCategories[0]?.id ?? null
  );

  const handleCreateBook = async () => {
    if (!newTitle.trim() || !newAuthor.trim() || !newPages.trim() || !newCategoryId) {
      return;
    }

    await onCreateBook({
      title: newTitle.trim(),
      author: newAuthor.trim(),
      pages: Number(newPages.trim()),
      category_id: newCategoryId,
    });

    setNewTitle('');
    setNewAuthor('');
    setNewPages('');
    setNewCategoryId(availableCategories[0]?.id ?? null);
    setShowCreateForm(false);
  };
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
          <Text className="mb-6 text-3xl font-semibold text-slate-900 text-center">
            📚 Catálogo de Libros
          </Text>

          <TouchableOpacity
            onPress={() => setShowCreateForm((prev) => !prev)}
            className="mb-4 items-center rounded-3xl bg-green-600 px-4 py-4 shadow-sm"
          >
            <Text className="text-base font-semibold text-white">
              {showCreateForm ? 'Cerrar formulario' : '➕ Crear libro'}
            </Text>
          </TouchableOpacity>

          {showCreateForm && (
            <View className="mb-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
              <TextInput
                placeholder="Título"
                value={newTitle}
                onChangeText={setNewTitle}
                className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 shadow-sm"
              />
              <TextInput
                placeholder="Autor"
                value={newAuthor}
                onChangeText={setNewAuthor}
                className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 shadow-sm"
              />
              <TextInput
                placeholder="Páginas"
                value={newPages}
                onChangeText={setNewPages}
                keyboardType="numeric"
                className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 shadow-sm"
              />
              <Text className="mb-2 text-sm font-semibold text-slate-700">Categoría</Text>
              <View className="mb-4 flex-row flex-wrap gap-2">
                {availableCategories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => setNewCategoryId(category.id)}
                    className={`rounded-full px-4 py-2 ${newCategoryId === category.id ? 'bg-blue-600' : 'bg-slate-100'}`}
                  >
                    <Text className={newCategoryId === category.id ? 'text-white' : 'text-slate-700'}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                onPress={handleCreateBook}
                className="items-center rounded-3xl bg-blue-600 px-4 py-4 shadow-sm"
              >
                <Text className="text-base font-semibold text-white">Guardar libro</Text>
              </TouchableOpacity>
            </View>
          )}

          <TextInput
            placeholder="🔍 Buscar por nombre..."
            value={query}
            onChangeText={onQueryChange}
            className="mb-4 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
          />

          <View className="mb-4 flex-row gap-3">
            <TextInput
              placeholder="🏷️ Tipo"
              value={filterType}
              onChangeText={onFilterTypeChange}
              className="flex-1 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
            />
            <TextInput
              placeholder="📂 Categoría"
              value={filterCategory}
              onChangeText={onFilterCategoryChange}
              className="flex-1 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
            />
          </View>

          <Text className="mb-4 text-sm font-medium text-slate-500">
            📊 Resultados: {filtered.length}
          </Text>

          {filtered.length === 0 ? (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8">
              <Text className="text-base text-slate-600 text-center">
                📭 No se encontraron libros.
              </Text>
            </View>
          ) : (
            filtered.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isFavorite={favorites.some((f) => f.bookId === book.id)}
                onToggleFavorite={onToggleFavorite}
                onPress={onVisitBook}
                onUpdate={onUpdateBook}
                onDelete={onDeleteBook}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
