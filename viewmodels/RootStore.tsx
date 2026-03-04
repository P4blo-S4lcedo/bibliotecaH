import React, { createContext, useContext, useMemo, useState } from 'react';
import { BOOKS, EVENTS } from '../constants/mockData';
import { Book, EventItem, HistoryEntry, User } from '../models/types';

type RootStoreType = {
  books: Book[];
  events: EventItem[];
  favorites: string[]; // book ids
  reservedEvents: string[]; // event ids
  history: HistoryEntry[];
  user?: User | null;
  toggleFavorite: (bookId: string) => void;
  visitBook: (bookId: string) => void;
  registerForEvent: (eventId: string) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
};

const RootStoreContext = createContext<RootStoreType | undefined>(undefined);

export const RootStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books] = useState<Book[]>(BOOKS);
  const [events] = useState<EventItem[]>(EVENTS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [reservedEvents, setReservedEvents] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const toggleFavorite = (bookId: string) => {
    setFavorites((prev) => (prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [bookId, ...prev]));
  };

  const visitBook = (bookId: string) => {
    const entry: HistoryEntry = { bookId, visitedAt: new Date().toISOString() };
    setHistory((h) => [entry, ...h]);
  };

  const registerForEvent = (eventId: string) => {
    setReservedEvents((prev) => (prev.includes(eventId) ? prev : [eventId, ...prev]));
  };

  const login = (name: string, email: string) => {
    const u: User = { id: String(Date.now()), name, email };
    setUser(u);
  };

  const logout = () => setUser(null);

  const updateProfile = (name: string, email: string) => {
    setUser((u) => (u ? { ...u, name, email } : u));
  };

  const value = useMemo(
    () => ({ books, events, favorites, reservedEvents, history, user, toggleFavorite, visitBook, registerForEvent, login, logout, updateProfile }),
    [books, events, favorites, reservedEvents, history, user]
  );

  return <RootStoreContext.Provider value={value}>{children}</RootStoreContext.Provider>;
};

export const useRootStore = () => {
  const ctx = useContext(RootStoreContext);
  if (!ctx) throw new Error('useRootStore must be used within RootStoreProvider');
  return ctx;
};

export default {};
