export type Category = {
  id: number;
  name: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  pages: number;
  type: string;
  category: string | Category;
};

export type CreateBookPayload = {
  title: string;
  author: string;
  pages: number;
  category_id: number;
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

export type Category = {
  id: number;
  name: string;
};

export type Favorite = {
  id: string;
  bookId: string;
  userId: string;
};

export type Reservation = {
  id: string;
  eventId: string;
  userId: string;
  date: string;
};

export default {};
