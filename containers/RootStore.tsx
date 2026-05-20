import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  Book,
  Category,
  CreateBookPayload,
  EventItem,
  Favorite,
  HistoryEntry,
  Reservation,
  User,
} from '../models/types';

import {
  apiAddFavorite,
  apiAddToHistory,
  apiCancelReservation,
  apiCreateBook,
  apiCreateEvent,
  apiCreateReservation,
  apiDeleteBook,
  apiDeleteEvent,
  apiGetBooks,
  apiGetEvents, // Se mantiene como estaba en el contexto original
  apiGetFavorites,
  apiGetMe,
  apiGetReservations,
  apiLogin,
  apiRegister,
  apiRemoveFavorite,
  apiUpdateBook,
  apiUpdateEvent,
  apiUpdateUser,
  getCategories
} from '../services/api';

import * as tokenStorage from '../services/token';

type RootStoreType = {
  books: Book[];
  events: EventItem[];
  favorites: Favorite[];
  reservedEvents: Reservation[];
  history: HistoryEntry[];
  user: User | null;
  categories: Category[];

  loadingAuth: boolean;
  hasToken: boolean;

  toggleFavorite: (bookId: string) => Promise<void>;
  visitBook: (bookId: string) => Promise<void>;
  registerForEvent: (eventId: string) => Promise<void>;
  cancelReservation: (reservationId: string) => Promise<void>;
  unregisterFromEvent: (eventId: string) => Promise<void>;
  createBook: (book: CreateBookPayload) => Promise<Book>;
  updateBook: (id: string, book: Partial<Book>) => Promise<Book>;
  deleteBook: (id: string) => Promise<void>;
  createEvent: (event: Omit<EventItem, 'id'>) => Promise<EventItem>;
  updateEvent: (id: string, event: Partial<EventItem>) => Promise<EventItem>;
  deleteEvent: (id: string) => Promise<void>;

  logout: () => Promise<void>;
  updateProfile: (
    name: string,
    email: string,
    password?: string
  ) => Promise<void>;

  login: (
    name: string,
    email: string,
    password?: string
  ) => Promise<void>;
};

const RootStoreContext = createContext<
  RootStoreType | undefined
>(undefined);

export const RootStoreProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [reservedEvents, setReservedEvents] = useState<
    Reservation[]
  >([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loadingAuth, setLoadingAuth] = useState(true);
  const [hasToken, setHasToken] = useState(false);

  const loadBooks = async () => {
    try {
      const data = await apiGetBooks();
      setBooks(data);
    } catch (err) {
      console.log('loadBooks error', err);
    }
  };

  const loadEvents = async () => {
    try {
      const data = await apiGetEvents();
      setEvents(data);
    } catch (err) {
      console.log('loadEvents error', err);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      console.log('loadCategories error', err);
    }
  };

  const loadFavorites = async () => {
    try {
      const data = await apiGetFavorites();
      setFavorites(data);
    } catch (err) {
      console.log('loadFavorites error', err);
    }
  };

  const loadReservations = async () => {
    try {
      const data = await apiGetReservations();
      setReservedEvents(data);
    } catch (err) {
      console.log('loadReservations error', err);
    }
  };

  const createEvent = async (event: Omit<EventItem, 'id'>) => {
    try {
      const created = await apiCreateEvent(event);
      setEvents((prev) => [...prev, created]);
      return created;
    } catch (err) {
      console.log('createEvent error', err);
      throw err;
    }
  };

  const updateEvent = async (
    id: string,
    event: Partial<EventItem>
  ) => {
    try {
      const updated = await apiUpdateEvent(id, event);
      setEvents((prev) =>
        prev.map((item) =>
          item.id === id ? updated : item
        )
      );
      return updated;
    } catch (err) {
      console.log('updateEvent error', err);
      throw err;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await apiDeleteEvent(id);
      setEvents((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log('deleteEvent error', err);
      throw err;
    }
  };

  // =========================
  // FAVORITES
  // =========================

  const toggleFavorite = async (bookId: string) => {
    try {
      const existing = favorites.find(
        (f) => f.bookId === bookId
      );

      if (existing) {
        const idToRemove = existing.id || bookId;
        await apiRemoveFavorite(idToRemove);

        setFavorites((prev) =>
          prev.filter((f) => f.bookId !== bookId)
        );
      } else {
        const fav = await apiAddFavorite(bookId);

        setFavorites((prev) => [...prev, fav]);
      }
    } catch (err) {
      console.log('toggleFavorite error', err);
    }
  };

  // =========================
  // HISTORY
  // =========================

  const visitBook = async (bookId: string) => {
    try {
      const entry = await apiAddToHistory(bookId);

      setHistory((prev) => [entry, ...prev]);
    } catch (err) {
      console.log('visitBook error', err);
    }
  };

  // =========================
  // BOOKS
  // =========================

  const createBook = async (book: CreateBookPayload) => {
    try {
      const created = await apiCreateBook(book);
      setBooks((prev) => [...prev, created]);
      return created;
    } catch (err) {
      console.log('createBook error', err);
      throw err;
    }
  };

  const updateBook = async (
    id: string,
    book: Partial<Book>
  ) => {
    try {
      const updated = await apiUpdateBook(id, book);
      setBooks((prev) =>
        prev.map((item) =>
          item.id === id ? updated : item
        )
      );
      return updated;
    } catch (err) {
      console.log('updateBook error', err);
      throw err;
    }
  };

  const deleteBook = async (id: string) => {
    try {
      await apiDeleteBook(id);
      setBooks((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log('deleteBook error', err);
      throw err;
    }
  };

  // =========================
  // EVENTS
  // =========================

  const registerForEvent = async (eventId: string) => {
    try {
      if (!user) {
        console.log('registerForEvent: no user logged in');
        return;
      }

      const existing = reservedEvents.find(
        (r) => r.eventId === eventId
      );

      if (existing) {
        return;
      }

      const reservation =
        await apiCreateReservation(eventId, user.id);

      setReservedEvents((prev) => [
        ...prev,
        reservation,
      ]);
    } catch (err) {
      console.log('registerForEvent error', err);
    }
  };

  const unregisterFromEvent = async (eventId: string) => {
    try {
      const existing = reservedEvents.find(
        (r) => r.eventId === eventId
      );

      if (!existing) {
        return;
      }

      await cancelReservation(existing.id);
    } catch (err) {
      console.log('unregisterFromEvent error', err);
    }
  };

  const cancelReservation = async (reservationId: string) => {
    try {
      await apiCancelReservation(reservationId);
      setReservedEvents((prev) =>
        prev.filter((r) => r.id !== reservationId)
      );
    } catch (err) {
      console.log('cancelReservation error', err);
    }
  };

  // =========================
  // LOGIN
  // =========================

  const login = async (
    name: string,
    email: string,
    password?: string
  ) => {
    try {
      if (password) { // Esta lógica estaba en el contexto original
        await apiRegister(name, email, password);

        const token = await apiLogin( // Esta lógica estaba en el contexto original
          email,
          password
        );

        await tokenStorage.saveToken(token);

        // IMPORTANTE
        setHasToken(true);

        const me = await apiGetMe();

        setUser(me);

        await loadBooks();
        await loadEvents();
        await loadFavorites();
        await loadReservations();

        return; // Esta lógica estaba en el contexto original
      }

      // fallback local // Esta lógica estaba en el contexto original
      setHasToken(true);

      setUser({
        id: String(Date.now()),
        name,
        email,
      });

      await loadBooks();
      await loadEvents();
      await loadCategories();
    } catch (err) {
      console.log('login error', err);

      setHasToken(false);

      setUser(null);
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = async () => {
    try {
      await tokenStorage.clearToken();
    } catch (err) {
      console.log('logout clear token error', err);
    }

    setHasToken(false);

    setUser(null);

    setBooks([]);
    setEvents([]);
    setFavorites([]);
    setReservedEvents([]);
    setHistory([]);
    setCategories([]);
  };

  // =========================
  // UPDATE PROFILE
  // =========================

  const updateProfile = async (
    name: string,
    email: string,
    password?: string
  ) => {
    if (!user) return;

    try {
      const updated = await apiUpdateUser(
        name,
        email,
        password
      );

      setUser(updated);
    } catch (err) {
      console.log('updateProfile error', err);

      setUser((prev) =>
        prev
          ? {
              ...prev,
              name,
              email,
            }
          : prev
      );
    }
  };

  // =========================
  // AUTH HYDRATION
  // =========================

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        const token =
          await tokenStorage.getToken();

        if (!mounted) return;

        // NO TOKEN
        if (!token) {
          setHasToken(false);
          setLoadingAuth(false);

          return;
        }

        // TOKEN EXISTS
        setHasToken(true);

        // IMPORTANTÍSIMO:
        // liberar render inmediatamente
        setLoadingAuth(false);

        // fetch user AFTER first paint
        const fetchMe = async () => {
          try {
            const me = await apiGetMe();

            if (!mounted) return;

            setUser(me);
            await loadBooks();
            await loadEvents();
            await loadFavorites();
            await loadReservations();
          } catch (err) {
            console.log(
              'apiGetMe error',
              err
            );

            // token inválido
            await tokenStorage.clearToken();

            if (!mounted) return;

            setHasToken(false);
            setUser(null);
          }
        };

        // defer web hydration-safe
        if (
          typeof requestAnimationFrame ===
          'function'
        ) {
          requestAnimationFrame(() => {
            setTimeout(fetchMe, 0);
          });
        } else {
          setTimeout(fetchMe, 0);
        }
      } catch (err) {
        console.log(
          'initialize auth error',
          err
        );

        if (!mounted) return;

        setHasToken(false);
        setLoadingAuth(false);
      }
    };

    // IMPORTANTÍSIMO:
    // defer initialize
    if (
      typeof requestAnimationFrame ===
      'function'
    ) {
      requestAnimationFrame(() => {
        initialize();
      });
    } else {
      initialize();
    }

    return () => {
      mounted = false;
    };
  }, []);

  // =========================
  // CONTEXT VALUE
  // =========================

  const value = useMemo(
    () => ({
      books,
      events,
      favorites,
      reservedEvents,
      history,
      user,
      categories,

      loadingAuth,
      hasToken,

      toggleFavorite,
      visitBook,
      registerForEvent,
      cancelReservation,
      unregisterFromEvent,
      createBook,
      updateBook,
      deleteBook,
      createEvent,
      updateEvent,
      deleteEvent,

      login,
      // register, // Eliminado para revertir al estado original
      logout,
      updateProfile,
    }),
    [
      books,
      events,
      favorites,
      reservedEvents,
      history,
      user,
      categories,

      loadingAuth,
      hasToken,
    ]
  );

  return (
    <RootStoreContext.Provider value={value}>
      {children}
    </RootStoreContext.Provider>
  );
};

export const useRootStore = () => {
  const ctx = useContext(RootStoreContext);

  if (!ctx) {
    throw new Error(
      'useRootStore must be used within RootStoreProvider'
    );
  }

  return ctx;
};