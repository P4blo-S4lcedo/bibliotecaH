import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EventsScreen from '../components/EventsScreen';
import { useRootStore } from './RootStore';

export default function EventsContainer() {
  const {
    events,
    reservedEvents,
    registerForEvent,
    unregisterFromEvent,
    createEvent,
    updateEvent,
    deleteEvent,
  } = useRootStore();
  const insets = useSafeAreaInsets();

  return (
    <EventsScreen
      insetsTop={insets.top}
      events={events}
      reservedEvents={reservedEvents}
      onRegister={registerForEvent}
      onUnregister={unregisterFromEvent}
      onCreateEvent={createEvent}
      onUpdateEvent={updateEvent}
      onDeleteEvent={deleteEvent}
    />
  );
}
