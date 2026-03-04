import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useRootStore } from '../viewmodels/RootStore';

export default function Index() {
  const { user } = useRootStore();
  const router = useRouter();

  useEffect(() => {
    // Delay the navigation slightly to ensure root Slot and child navigators mount.
    const t = setTimeout(() => {
      if (user) {
        router.replace('/(tabs)');
      } else {
        router.replace('/login');
      }
    }, 30);

    return () => clearTimeout(t);
  }, [user]);

  return null;
}
