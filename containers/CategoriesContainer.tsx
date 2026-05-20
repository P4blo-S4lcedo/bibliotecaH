import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CategoriesScreen from '../components/CategoriesScreen';
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from '../services/api';
import { useRootStore } from './RootStore';

type Category = {
  id: number;
  name: string;
};

export default function CategoriesContainer() {
  const { books, favorites, toggleFavorite, visitBook } = useRootStore();
  const insets = useSafeAreaInsets();

  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories', error);
      Alert.alert('Error', 'No se pudieron cargar las categorías.');
    }
  }

  async function handleCreateCategory() {
    if (!newCategory.trim()) return;

    try {
      await createCategory(newCategory.trim());
      setNewCategory('');
      loadCategories();
    } catch (error) {
      console.error('Error creating category', error);
      Alert.alert('Error', 'No se pudo crear la categoría.');
    }
  }

  function startEditCategory(category: Category) {
    setEditingId(category.id);
    setEditName(category.name);
  }

  async function handleUpdateCategory() {
    if (!editingId || !editName.trim()) return;

    try {
      await updateCategory(editingId, editName.trim());
      setEditingId(null);
      setEditName('');
      loadCategories();
    } catch (error) {
      console.error('Error updating category', error);
      Alert.alert('Error', 'No se pudo actualizar la categoría.');
    }
  }

  async function handleDeleteCategory(id: number) {
    try {
      await deleteCategory(id);
      loadCategories();
    } catch (error) {
      console.error('Error deleting category', error);
      Alert.alert('Error', 'No se pudo eliminar la categoría.');
    }
  }

  function cancelEditing() {
    setEditingId(null);
    setEditName('');
  }

  return (
    <CategoriesScreen
      insetsTop={insets.top}
      categories={categories}
      books={books}
      favorites={favorites}
      newCategory={newCategory}
      editName={editName}
      editingId={editingId}
      onNewCategoryChange={setNewCategory}
      onEditNameChange={setEditName}
      onCreateCategory={handleCreateCategory}
      onStartEditCategory={startEditCategory}
      onUpdateCategory={handleUpdateCategory}
      onCancelEdit={cancelEditing}
      onDeleteCategory={handleDeleteCategory}
      onToggleFavorite={toggleFavorite}
      onVisitBook={visitBook}
    />
  );
}
