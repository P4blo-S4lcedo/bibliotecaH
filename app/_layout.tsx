import { Slot } from 'expo-router';
import { RootStoreProvider } from '../containers/RootStore';
import '../styles/global.css';

export default function Layout() {
  return (
    <RootStoreProvider>
      <Slot />
    </RootStoreProvider>
  );  
}