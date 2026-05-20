import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ReservationsScreen from '../components/ReservationsScreen';
import { useRootStore } from './RootStore';

export default function ReservationsContainer() {
  const { events, reservedEvents, cancelReservation } = useRootStore();
  const insets = useSafeAreaInsets();

  return (
    <ReservationsScreen
      insetsTop={insets.top}
      events={events}
      reservations={reservedEvents}
      onCancelReservation={cancelReservation}
    />
  );
}
