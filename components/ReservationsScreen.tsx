import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { EventItem, Reservation } from '../models/types';

type Props = {
  insetsTop: number;
  events: EventItem[];
  reservations: Reservation[];
  onCancelReservation: (reservationId: string) => void;
};

export default function ReservationsScreen({ insetsTop, events, reservations, onCancelReservation }: Props) {
  const reservedItems = reservations
    .map((reservation) => ({
      reservation,
      event: events.find((event) => event.id === reservation.eventId),
    }))
    .filter((item) => item.event);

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
          <Text className="mb-6 text-3xl font-semibold text-slate-900 text-center">🎟️ Reservas / Inscripciones</Text>

          {reservedItems.length === 0 ? (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8">
              <Text className="text-base text-slate-600 text-center">📭 No estás inscrito en eventos.</Text>
            </View>
          ) : (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
              {reservedItems.map(({ reservation, event }, idx) => (
                <View
                  key={reservation.id}
                  className={`px-5 py-4 ${idx !== reservedItems.length - 1 ? 'border-b border-slate-200' : ''}`}
                >
                  <Text className="text-base font-semibold text-slate-900">🎭 {event?.name}</Text>
                  <Text className="text-sm text-slate-500">
                    📅 {event?.date} • 🕒 {event?.time}
                  </Text>
                  <Text className="text-sm text-slate-500">📍 {event?.place}</Text>
                  <TouchableOpacity
                    onPress={() => onCancelReservation(reservation.id)}
                    className="mt-3 rounded-2xl bg-red-500 px-4 py-3"
                  >
                    <Text className="text-center text-sm font-semibold text-white">Cancelar reserva</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
