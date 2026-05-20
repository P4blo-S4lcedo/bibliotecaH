import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

import {
  ActivityIndicator,
  Text,
  View,
} from 'react-native';

import { useRootStore } from '../containers/RootStore';

export default function RootIndex() {
  const {
    user,
    loadingAuth,
    hasToken,
  } = useRootStore();

  const router = useRouter();

  const navigatedRef = useRef(false);

  useEffect(() => {
    // esperar hydration
    if (loadingAuth) return;

    // evitar loops
    if (navigatedRef.current) return;

    const navigate = () => {
      // NO TOKEN
      if (!hasToken) {
        navigatedRef.current = true;

        router.replace('/login');

        return;
      }

      // TOKEN + USER
      if (hasToken && user) {
        navigatedRef.current = true;

        router.replace('/(tabs)');

        return;
      }

      // TOKEN pero user null
      // apiGetMe falló
      if (hasToken && !user) {
        navigatedRef.current = true;

        router.replace('/login');
      }
    };

    // hydration-safe navigation
    requestAnimationFrame(() => {
      setTimeout(navigate, 0);
    });
  }, [
    user,
    loadingAuth,
    hasToken,
    router,
  ]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ActivityIndicator size="large" />

      <Text
        style={{
          marginTop: 12,
        }}
      >
        Cargando...
      </Text>
    </View>
  );
}