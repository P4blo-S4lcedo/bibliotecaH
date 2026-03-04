import React from 'react';
import { RootStoreProvider } from '../viewmodels/RootStore';
import { Slot } from 'expo-router';

export default function Layout() {
  return (
    <RootStoreProvider>      
      <Slot />
    </RootStoreProvider>
  );
}
