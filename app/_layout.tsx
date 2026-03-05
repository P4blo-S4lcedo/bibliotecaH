import { Slot } from 'expo-router';
import React from 'react';
import { RootStoreProvider } from '../viewmodels/RootStore';

// Root layout: provide RootStore to the app and render the file-based routing Slot.
export default function Layout() {
  return (
    <RootStoreProvider>
      <Slot />
    </RootStoreProvider>
  );
}
