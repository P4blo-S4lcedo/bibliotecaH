import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Book, Favorite } from '../models/types';
import BookCard from './BookCard';

type Category = {
  id: number;
  name: string;
};

type Props = {
  insetsTop: number;
  categories: Category[];
  books: Book[];
  favorites: Favorite[];
  newCategory: string;
  editName: string;
  editingId: number | null;
  onNewCategoryChange: (value: string) => void;
  onEditNameChange: (value: string) => void;
  onCreateCategory: () => void;
  onStartEditCategory: (category: Category) => void;
  onUpdateCategory: () => void;
  onCancelEdit: () => void;
  onDeleteCategory: (id: number) => void;
  onToggleFavorite: (id: string) => void;
  onVisitBook: (id: string) => void;
};

export default function CategoriesScreen({
  insetsTop,
  categories,
  books,
  favorites,
  newCategory,
  editName,
  editingId,
  onNewCategoryChange,
  onCreateCategory,
  onStartEditCategory,
  onUpdateCategory,
  onCancelEdit,
  onDeleteCategory,
  onToggleFavorite,
  onVisitBook,
  onEditNameChange,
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
          <Text className="text-3xl font-semibold mb-6 text-slate-900 text-center">📂 Categorías</Text>

          <View className="mb-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <TextInput
              placeholder="📝 Nueva categoría"
              value={newCategory}
              onChangeText={onNewCategoryChange}
              className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 shadow-sm"
            />
            <TouchableOpacity
              onPress={onCreateCategory}
              className="items-center rounded-3xl bg-blue-600 px-4 py-3 shadow-sm"
            >
              <Text className="text-base font-semibold text-white">➕ Crear categoría</Text>
            </TouchableOpacity>
          </View>

          {editingId !== null && (
            <View className="mb-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <TextInput
                placeholder="✏️ Editar categoría"
                value={editName}
                onChangeText={onEditNameChange}
                className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 shadow-sm"
              />
              <TouchableOpacity
                onPress={onUpdateCategory}
                className="mb-2 items-center rounded-3xl bg-blue-600 px-4 py-3 shadow-sm"
              >
                <Text className="text-base font-semibold text-white">💾 Actualizar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onCancelEdit} className="items-center rounded-3xl bg-slate-100 px-4 py-3 shadow-sm">
                <Text className="text-base font-semibold text-slate-900">❌ Cancelar</Text>
              </TouchableOpacity>
            </View>
          )}

          {categories.map((category) => (
            <View key={category.id} className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <View className="mb-3 flex-row items-center justify-between">
                <Text className="text-xl font-semibold text-slate-900">📚 {category.name}</Text>
                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => onStartEditCategory(category)}
                    className="rounded-2xl bg-slate-100 px-3 py-2 shadow-sm"
                  >
                    <Text className="text-sm text-slate-700">✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => onDeleteCategory(category.id)}
                    className="rounded-2xl bg-red-500 px-3 py-2 shadow-sm"
                  >
                    <Text className="text-sm text-white">🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {books
                .filter((book) => {
                  const bookCategory =
                    typeof book.category === 'string'
                      ? book.category
                      : book.category?.name ?? 'Sin categoría';
                  return bookCategory === category.name;
                })
                .map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    isFavorite={favorites.some((f) => f.bookId === book.id)}
                    onToggleFavorite={onToggleFavorite}
                    onPress={onVisitBook}
                  />
                ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
