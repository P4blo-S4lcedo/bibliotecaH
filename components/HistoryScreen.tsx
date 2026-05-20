import { ScrollView, Text, View } from 'react-native';
import { HistoryEntry } from '../models/types';

type HistoryWithTitle = HistoryEntry & { title: string };

type Props = {
  insetsTop: number;
  totalVisited: number;
  visitedThisWeek: number;
  categoryMostVisited: string;
  historyWithTitles: HistoryWithTitle[];
};

export default function HistoryScreen({
  insetsTop,
  totalVisited,
  visitedThisWeek,
  categoryMostVisited,
  historyWithTitles,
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
          <Text className="mb-6 text-3xl font-semibold text-slate-900 text-center">📖 Historial de Lectura</Text>

          <View className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <View className="mb-4">
              <Text className="text-sm text-slate-500">📊 Total visitados</Text>
              <Text className="text-2xl font-bold text-slate-900">{totalVisited}</Text>
            </View>
            <View className="mb-4">
              <Text className="text-sm text-slate-500">📅 Visitados esta semana</Text>
              <Text className="text-2xl font-bold text-slate-900">{visitedThisWeek}</Text>
            </View>
            <View>
              <Text className="text-sm text-slate-500">🏆 Categoría más visitada</Text>
              <Text className="text-2xl font-bold text-slate-900">{categoryMostVisited}</Text>
            </View>
          </View>

          <Text className="mb-3 text-lg font-semibold text-slate-900">📚 Historial de libros visitados</Text>

          {historyWithTitles.length === 0 ? (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8">
              <Text className="text-base text-slate-600 text-center">📭 No hay historial de visitas.</Text>
            </View>
          ) : (
            <View className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
              {historyWithTitles.map((h, idx) => (
                <View
                  key={idx}
                  className={`px-5 py-4 ${idx !== historyWithTitles.length - 1 ? 'border-b border-slate-200' : ''}`}
                >
                  <Text className="text-sm font-medium text-slate-900">📖 {h.title}</Text>
                  <Text className="text-xs text-slate-500">
                    🕒 {new Date(h.visitedAt).toLocaleString()}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
