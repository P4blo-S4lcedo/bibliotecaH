import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EventItem } from '../models/types';

type Props = {
  event: EventItem;
  isRegistered: boolean;
  onRegister: (id: string) => void;
};

export const EventCard: React.FC<Props> = ({ event, isRegistered, onRegister }) => {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, []);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  return (
    <Animated.View style={[styles.wrapper, { opacity: anim, transform: [{ translateY }, { scale }] }]}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>{event.name}</Text>
          <Text style={styles.smallMeta}>{event.date} • {event.time}</Text>
        </View>

        <Text style={styles.meta}>{event.place} • Moderador: {event.moderator}</Text>
        <Text style={styles.desc}>{event.description}</Text>

        <View style={styles.row}>
          <TouchableOpacity onPressIn={onPressIn} onPressOut={onPressOut} style={[styles.button, isRegistered && styles.buttonGhost]} onPress={() => onRegister(event.id)}>
            <Text style={[styles.buttonText, isRegistered && { color: '#000' }]}>{isRegistered ? 'Inscrito' : 'Inscribirse'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  card: { padding: 14, borderRadius: 12, backgroundColor: '#fff', elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 16, fontWeight: '700' },
  smallMeta: { color: '#666', fontSize: 12 },
  meta: { color: '#666', marginBottom: 8 },
  desc: { marginTop: 4, color: '#444' },
  row: { marginTop: 12, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  small: { color: '#666' },
  button: { backgroundColor: '#1976d2', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  buttonGhost: { backgroundColor: '#eee' },
  buttonText: { color: '#fff', fontWeight: '600' }
});

export default EventCard;
