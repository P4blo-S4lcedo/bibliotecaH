import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Book } from '../models/types';

type Props = {
  book: Book;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPress?: (id: string) => void;
  onUpdate?: (id: string, book: Partial<Book>) => void;
  onDelete?: (id: string) => void;
};

export const BookCard: React.FC<Props> = ({
  book,
  isFavorite,
  onToggleFavorite,
  onPress,
  onUpdate,
  onDelete,
}) => {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(book.title);
  const [editAuthor, setEditAuthor] = useState(book.author);
  const [editType, setEditType] = useState(book.type);
  const getCategoryLabel = (category: string | { name?: string } | null | undefined) =>
    typeof category === 'string'
      ? category
      : category?.name ?? 'Sin categoría';

  const [editCategory, setEditCategory] = useState(
    getCategoryLabel(book.category)
  );

  useEffect(() => {
    setEditTitle(book.title);
    setEditAuthor(book.author);
    setEditType(book.type);
    setEditCategory(getCategoryLabel(book.category));
  }, [book]);

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, [anim]);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  const categoryLabel = getCategoryLabel(book.category);

  const handleSave = () => {
    if (!onUpdate) {
      setIsEditing(false);
      return;
    }

    onUpdate(book.id, {
      title: editTitle.trim(),
      author: editAuthor.trim(),
      type: editType.trim(),
      category: editCategory.trim(),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(book.title);
    setEditAuthor(book.author);
    setEditType(book.type);
    setEditCategory(categoryLabel);
  };

  const handleDelete = () => {
    if (!onDelete) return;

    Alert.alert(
      'Eliminar libro',
      '¿Estás seguro de que quieres eliminar este libro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => onDelete(book.id) },
      ]
    );
  };

  return (
    <Animated.View
      className="mb-4"
      style={{ opacity: anim, transform: [{ translateY }, { scale }] }}
    >
      <View className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <View className="mb-4 flex-row items-start justify-between gap-3">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onPress && onPress(book.id)}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            className="flex-1"
          >
            <Text numberOfLines={2} className="text-lg font-semibold text-slate-900 mb-2">
              📖 {book.title}
            </Text>
            <Text className="text-sm text-slate-500 mb-1">👤 {book.author}</Text>
            <Text className="text-sm text-slate-500">🏷️ {book.type} • {categoryLabel}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onToggleFavorite(book.id)}
            className="rounded-2xl bg-slate-100 px-3 py-2 shadow-sm"
          >
            <Text className="text-lg">{isFavorite ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        {onUpdate && onDelete && (
          <View className="mt-3 flex-row items-center justify-between gap-2">
            <TouchableOpacity
              onPress={() => setIsEditing((prev) => !prev)}
              className="flex-1 rounded-2xl bg-blue-600 px-3 py-3"
            >
              <Text className="text-center text-sm font-semibold text-white">
                {isEditing ? 'Cancelar edición' : 'Editar'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleDelete}
              className="flex-1 rounded-2xl bg-red-500 px-3 py-3"
            >
              <Text className="text-center text-sm font-semibold text-white">Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}

        {isEditing && onUpdate && (
          <View className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <TextInput
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="Título"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={editAuthor}
              onChangeText={setEditAuthor}
              placeholder="Autor"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={editType}
              onChangeText={setEditType}
              placeholder="Tipo"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={editCategory}
              onChangeText={setEditCategory}
              placeholder="Categoría"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <View className="mt-4 flex-row gap-2">
              <TouchableOpacity
                onPress={handleSave}
                className="flex-1 rounded-2xl bg-green-600 px-3 py-3"
              >
                <Text className="text-center text-sm font-semibold text-white">Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleCancel}
                className="flex-1 rounded-2xl bg-slate-200 px-3 py-3"
              >
                <Text className="text-center text-sm font-semibold text-slate-900">Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
};

export default BookCard;
