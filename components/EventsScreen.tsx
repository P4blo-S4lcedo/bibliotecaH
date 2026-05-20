import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { EventItem, Reservation } from '../models/types';
import EventCard from './EventCard';

type Props = {
  insetsTop: number;
  events: EventItem[];
  reservedEvents: Reservation[];
  onRegister: (id: string) => void;
  onUnregister: (id: string) => void;
  onCreateEvent: (event: Omit<EventItem, 'id'>) => Promise<EventItem>;
  onUpdateEvent: (id: string, event: Partial<EventItem>) => Promise<EventItem>;
  onDeleteEvent: (id: string) => Promise<void>;
};

export default function EventsScreen({
  insetsTop,
  events,
  reservedEvents,
  onRegister,
  onUnregister,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
}: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [place, setPlace] = useState('');
  const [moderator, setModerator] = useState('');
  const [capacity, setCapacity] = useState('');

  const handleCreate = async () => {
    if (!name.trim() || !description.trim() || !eventDate.trim() || !eventTime.trim() || !place.trim() || !moderator.trim() || !capacity.trim()) {
      return;
    }

    await onCreateEvent({
      name: name.trim(),
      description: description.trim(),
      date: eventDate.trim(),
      time: eventTime.trim(),
      place: place.trim(),
      moderator: moderator.trim(),
      capacity: Number(capacity.trim()),
    });

    setName('');
    setDescription('');
    setEventDate('');
    setEventTime('');
    setPlace('');
    setModerator('');
    setCapacity('');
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
          <Text className="mb-6 text-3xl font-semibold text-slate-900 text-center">🎭 Eventos y Actividades</Text>

          <View className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <Text className="mb-4 text-lg font-semibold text-slate-900">➕ Crear nuevo evento</Text>
            <TextInput
              placeholder="Nombre"
              value={name}
              onChangeText={setName}
              className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              placeholder="Descripción"
              value={description}
              onChangeText={setDescription}
              className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <View className="mb-3 flex-row gap-3">
              <TextInput
                placeholder="YYYY-MM-DD"
                value={eventDate}
                onChangeText={setEventDate}
                className="flex-1 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
              />
              <TextInput
                placeholder="HH:mm"
                value={eventTime}
                onChangeText={setEventTime}
                className="flex-1 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
              />
            </View>
            <TextInput
              placeholder="Lugar"
              value={place}
              onChangeText={setPlace}
              className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              placeholder="Moderador"
              value={moderator}
              onChangeText={setModerator}
              className="mb-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TextInput
              placeholder="Capacidad"
              value={capacity}
              onChangeText={setCapacity}
              keyboardType="numeric"
              className="mb-4 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <TouchableOpacity
              onPress={handleCreate}
              className="items-center rounded-3xl bg-green-600 px-4 py-3 shadow-sm"
            >
              <Text className="text-base font-semibold text-white">Guardar evento</Text>
            </TouchableOpacity>
          </View>

          {events.length === 0 ? (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8">
              <Text className="text-base text-slate-600 text-center">📅 No hay eventos disponibles.</Text>
            </View>
          ) : (
            events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isRegistered={reservedEvents.some((r) => r.eventId === event.id)}
                onRegister={onRegister}
                onUnregister={onUnregister}
                onUpdate={onUpdateEvent}
                onDelete={onDeleteEvent}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
