import { useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HistoryScreen from '../components/HistoryScreen';
import { useRootStore } from './RootStore';

export default function HistoryContainer() {
  const { history, books } = useRootStore();
  const insets = useSafeAreaInsets();

  const totalVisited = history.length;

  const visitedThisWeek = useMemo(() => {
    return history.filter((h) => {
      const then = new Date(h.visitedAt);
      const now = new Date();
      const diff = (now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    }).length;
  }, [history]);

  const categoryMostVisited = useMemo(() => {
    const map: Record<string, number> = {};
    history.forEach((h) => {
      const b = books.find((x) => x.id === h.bookId);
      if (!b) return;
      const bookCategory =
        typeof b.category === 'string'
          ? b.category
          : b.category?.name ?? 'Sin categoría';
      map[bookCategory] = (map[bookCategory] || 0) + 1;
    });
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] ?? '—';
  }, [history, books]);

  const historyWithTitles = history.map((h) => ({
    ...h,
    title: books.find((x) => x.id === h.bookId)?.title ?? h.bookId,
  }));

  return (
    <HistoryScreen
      insetsTop={insets.top}
      totalVisited={totalVisited}
      visitedThisWeek={visitedThisWeek}
      categoryMostVisited={categoryMostVisited}
      historyWithTitles={historyWithTitles}
    />
  );
}
