import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { EventItem } from '../models/types';

type Props = {
  event: EventItem;
  isRegistered: boolean;
  onRegister: (id: string) => void;
  onUnregister: (id: string) => void;
  onUpdate: (id: string, event: Partial<EventItem>) => void;
  onDelete: (id: string) => void;
};

export const EventCard: React.FC<Props> = ({ event, isRegistered, onRegister, onUnregister, onUpdate, onDelete }) => {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, [anim]);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(event.name);
  const [description, setDescription] = useState(event.description);
  const [date, setDate] = useState(event.date);
  const [time, setTime] = useState(event.time);
  const [place, setPlace] = useState(event.place);
  const [moderator, setModerator] = useState(event.moderator);
  const [capacity, setCapacity] = useState(String(event.capacity));

  useEffect(() => {
    setName(event.name);
    setDescription(event.description);
    setDate(event.date);
    setTime(event.time);
    setPlace(event.place);
    setModerator(event.moderator);
    setCapacity(String(event.capacity));
  }, [event]);

  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  const handleSave = () => {
    onUpdate(event.id, {
      name: name.trim(),
      description: description.trim(),
      date: date.trim(),
      time: time.trim(),
      place: place.trim(),
      moderator: moderator.trim(),
      capacity: Number(capacity.trim()),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setName(event.name);
    setDescription(event.description);
    setDate(event.date);
    setTime(event.time);
    setPlace(event.place);
    setModerator(event.moderator);
    setCapacity(String(event.capacity));
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar evento',
      '¿Estás seguro de que quieres eliminar este evento?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => onDelete(event.id) },
      ]
    );
  };

  return (
    <Animated.View
      className="mb-4"
      style={{ opacity: anim, transform: [{ translateY }, { scale }] }}
    >
      <View className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="text-lg font-semibold text-slate-900">📅 {event.name}</Text>
          <Text className="text-xs text-slate-500">{event.date} • {event.time}</Text>
        </View>

        <Text className="text-sm text-slate-500 mb-1">📍 {event.place} • 👨‍🏫 {event.moderator}</Text>
        <Text className="text-sm text-slate-500 mb-2">👥 Capacidad: {event.capacity}</Text>
        <Text className="text-sm leading-6 text-slate-700">{event.description}</Text>

        <View className="mt-4 flex-row justify-between gap-2">
          <TouchableOpacity
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={() => isRegistered ? onUnregister(event.id) : onRegister(event.id)}
            className={`flex-1 rounded-2xl px-4 py-3 shadow-sm ${isRegistered ? 'bg-slate-100' : 'bg-blue-600'}`}
          >
            <Text className={`text-sm font-semibold ${isRegistered ? 'text-slate-900' : 'text-white'}`}>
              {isRegistered ? '❌ Cancelar inscripción' : '📝 Inscribirse'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsEditing((prev) => !prev)}
            className="flex-1 rounded-2xl bg-yellow-500 px-4 py-3 shadow-sm"
          >
            <Text className="text-center text-sm font-semibold text-white">{isEditing ? 'Cancelar' : 'Editar'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDelete}
            className="flex-1 rounded-2xl bg-red-500 px-4 py-3 shadow-sm"
          >
            <Text className="text-center text-sm font-semibold text-white">Eliminar</Text>
          </TouchableOpacity>
        </View>

        {isEditing && (
          <View className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Nombre"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Descripción"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <View className="mb-3 flex-row gap-3">
              <TextInput
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
                className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
              />
              <TextInput
                value={time}
                onChangeText={setTime}
                placeholder="HH:mm"
                className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
              />
            </View>
            <TextInput
              value={place}
              onChangeText={setPlace}
              placeholder="Lugar"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={moderator}
              onChangeText={setModerator}
              placeholder="Moderador"
              className="mb-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              value={capacity}
              onChangeText={setCapacity}
              placeholder="Capacidad"
              keyboardType="numeric"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <View className="mt-4 flex-row gap-2">
              <TouchableOpacity
                onPress={handleSave}
                className="flex-1 rounded-2xl bg-green-600 px-4 py-3 shadow-sm"
              >
                <Text className="text-center text-sm font-semibold text-white">Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleCancel}
                className="flex-1 rounded-2xl bg-slate-200 px-4 py-3 shadow-sm"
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

export default EventCard;
