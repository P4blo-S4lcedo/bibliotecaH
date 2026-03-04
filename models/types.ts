export type Book = {
  id: string;
  title: string;
  author: string;
  type: string;
  category: string;
};

export type EventItem = {
  id: string;
  name: string;
  description: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  place: string;
  moderator: string;
  capacity: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
};

export type HistoryEntry = {
  bookId: string;
  visitedAt: string; // ISO date
};

export default {};
