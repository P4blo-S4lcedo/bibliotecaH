import { Slot } from 'expo-router';
import React from 'react';
import { RootStoreProvider } from '../viewmodels/RootStore';

export default function Layout() {
  return (
    <RootStoreProvider>      
      <Slot />
    </RootStoreProvider>
  );
}
