import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Book } from '../models/types';

type Props = {
  book: Book;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPress?: (id: string) => void;
};

export const BookCard: React.FC<Props> = ({ book, isFavorite, onToggleFavorite, onPress }) => {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, []);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  return (
    <Animated.View style={[styles.wrapper, { opacity: anim, transform: [{ translateY }, { scale }] }] }>
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPress && onPress(book.id)}
        activeOpacity={0.9}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text numberOfLines={2} style={styles.title}>{book.title}</Text>
            <Text style={styles.meta}>{book.author} • {book.type}</Text>
          </View>
          <TouchableOpacity onPress={() => onToggleFavorite(book.id)} style={styles.heartBtn}>
            <Text style={[styles.heart, isFavorite && styles.heartActive]}>{isFavorite ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.category}>{book.category}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  card: { padding: 14, borderRadius: 12, backgroundColor: '#fff', elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  heartBtn: { marginLeft: 10, padding: 6 },
  heart: { fontSize: 20 },
  heartActive: { transform: [{ scale: 1.05 }] },
  meta: { color: '#555' },
  category: { marginTop: 10, fontSize: 12, color: '#777' }
});

export default BookCard;
