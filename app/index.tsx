import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useRootStore } from '../viewmodels/RootStore';

export default function RootIndex() {
  const { user } = useRootStore();
  const router = useRouter();

  useEffect(() => {
    // small delay to avoid navigating before root layout / navigators mount
    const t = setTimeout(() => {
      if (user) router.replace('/(tabs)');
      else router.replace('/login');
    }, 30);

    return () => clearTimeout(t);
  }, [user]);

  return null;
}
