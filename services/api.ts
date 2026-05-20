import axios from 'axios';

import {
  Book,
  Category,
  CreateBookPayload,
  EventItem,
  Favorite,
  HistoryEntry,
  Reservation,
} from '../models/types';

import {
  clearToken,
  getToken,
  saveToken,
} from './token';

const BASE_URL =
  'http://apibiblio-env-1.eba-iptmqma6.us-east-2.elasticbeanstalk.com';

export const apiClient = axios.create({
  baseURL: BASE_URL,

  // IMPORTANTÍSIMO
  timeout: 10000,
});

// =========================
// REQUEST INTERCEPTOR
// =========================

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (err) {
      console.log(
        'request interceptor error',
        err
      );

      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// =========================
// RESPONSE INTERCEPTOR
// =========================

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    console.log(
      'API RESPONSE ERROR:',
      error?.response?.status,
      error?.response?.data
    );

    // limpiar token inválido
    if (error?.response?.status === 401) {
      await clearToken();
    }

    return Promise.reject(error);
  }
);

// =========================
// TYPES
// =========================

type User = {
  id: string;
  name: string;
  email: string;
};

// =========================
// AUTH
// =========================

export async function apiRegister(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const response = await apiClient.post(
    '/auth/register',
    {
      name,
      email,
      password,
    }
  );

  return response.data;
}

export async function apiLogin(
  email: string,
  password: string
): Promise<string> {
  const response = await apiClient.post(
    '/auth/login',
    {
      email,
      password,
    }
  );

  const token =
    response.data.access_token ||
    response.data.token;

  if (!token) {
    throw new Error('No token received');
  }

  await saveToken(token);

  return token;
}

export async function apiGetMe(): Promise<User> {
  const response = await apiClient.get(
    '/users/me'
  );

  return response.data;
}

export async function apiUpdateUser(
  name: string,
  email: string,
  password?: string
): Promise<User> {
  const payload: any = {
    name,
    email,
  };

  if (password) {
    payload.password = password;
  }

  const response = await apiClient.put(
    '/users/me',
    payload
  );

  return response.data;
}

export async function apiGetUsers(): Promise<User[]> {
  const response = await apiClient.get('/users/');
  return response.data;
}

export async function apiGetUser(id: string): Promise<User> {
  const response = await apiClient.get(`/users/${id}`);
  return response.data;
}

// =========================
// BOOKS
// =========================

export async function apiGetBooks(): Promise<
  Book[]
> {
  const response = await apiClient.get(
    '/books/'
  );

  return response.data;
}

export async function apiCreateBook(
  book: CreateBookPayload
): Promise<Book> {
  const response = await apiClient.post(
    '/books/',
    book
  );

  return response.data;
}

export async function apiUpdateBook(
  id: string,
  book: Partial<Book>
): Promise<Book> {
  const response = await apiClient.put(
    `/books/${id}`,
    book
  );

  return response.data;
}

export async function apiDeleteBook(
  id: string
): Promise<void> {
  await apiClient.delete(`/books/${id}`);
}

export async function apiGetBook(
  id: string
): Promise<Book> {
  const response = await apiClient.get(
    `/books/${id}`
  );

  return response.data;
}

// =========================
// CATEGORIES
// =========================

export async function getCategories(): Promise<
  Category[]
> {
  const response = await apiClient.get(
    '/categories/'
  );

  return response.data;
}

export async function createCategory(
  name: string
): Promise<Category> {
  const response = await apiClient.post(
    '/categories/',
    { name }
  );

  return response.data;
}

export async function updateCategory(
  id: number,
  name: string
): Promise<Category> {
  const response = await apiClient.put(
    `/categories/${id}`,
    { name }
  );

  return response.data;
}

export async function deleteCategory(
  id: number
): Promise<void> {
  await apiClient.delete(
    `/categories/${id}`
  );
}

// =========================
// EVENTS
// =========================

type EventPayload = {
  id?: string;
  name: string;
  description: string;
  event_date: string;
  event_time: string;
  place: string;
  moderator: string;
  capacity: number;
};

const mapEvent = (event: EventPayload & { id: string }): EventItem => ({
  id: event.id,
  name: event.name,
  description: event.description,
  date: event.event_date,
  time: event.event_time?.substring(0, 5) || event.event_time,
  place: event.place,
  moderator: event.moderator,
  capacity: event.capacity,
});

const eventToPayload = (
  event: Omit<EventItem, 'id'>
): EventPayload => ({
  name: event.name,
  description: event.description,
  event_date: event.date,
  event_time: event.time,
  place: event.place,
  moderator: event.moderator,
  capacity: event.capacity,
});

const eventPartialToPayload = (
  event: Partial<EventItem>
): Partial<EventPayload> => {
  const payload: Partial<EventPayload> = {};

  if (event.name !== undefined) payload.name = event.name;
  if (event.description !== undefined) payload.description = event.description;
  if (event.date !== undefined) payload.event_date = event.date;
  if (event.time !== undefined) payload.event_time = event.time;
  if (event.place !== undefined) payload.place = event.place;
  if (event.moderator !== undefined) payload.moderator = event.moderator;
  if (event.capacity !== undefined) payload.capacity = event.capacity;

  return payload;
};

export async function apiGetEvents(): Promise<EventItem[]> {
  const response = await apiClient.get('/events/');

  return response.data.map(mapEvent);
}

export async function apiGetEvent(
  id: string
): Promise<EventItem> {
  const response = await apiClient.get(`/events/${id}`);

  return mapEvent(response.data);
}

export async function apiCreateEvent(
  event: Omit<EventItem, 'id'>
): Promise<EventItem> {
  const response = await apiClient.post(
    '/events/',
    eventToPayload(event)
  );

  return mapEvent(response.data);
}

export async function apiUpdateEvent(
  id: string,
  event: Partial<EventItem>
): Promise<EventItem> {
  const response = await apiClient.put(
    `/events/${id}`,
    eventPartialToPayload(event)
  );

  return mapEvent(response.data);
}

export async function apiDeleteEvent(
  id: string
): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}

// =========================
// HISTORY
// =========================

export async function apiGetHistory(): Promise<
  HistoryEntry[]
> {
  const response = await apiClient.get(
    '/history/'
  );

  return response.data;
}

export async function apiAddToHistory(
  bookId: string
): Promise<HistoryEntry> {
  const response = await apiClient.post(
    '/history/',
    {
      bookId,
      visitedAt: new Date().toISOString(),
    }
  );

  return response.data;
}

// =========================
// FAVORITES
// =========================

export async function apiGetFavorites(): Promise<
  Favorite[]
> {
  const response = await apiClient.get(
    '/favorites/'
  );

  // Normalize backend keys (snake_case) to app camelCase model
  return response.data.map((f: any) => ({
    id: f.id ?? f.favorite_id ?? String(f.book_id ?? ''),
    bookId: f.book_id ?? f.bookId ?? '',
    userId: f.user_id ?? f.userId ?? '',
  }));
}

export async function apiAddFavorite(
  bookId: string
): Promise<Favorite> {
  // Swagger indicates the endpoint receives an ID; send book_id in body to match
  const response = await apiClient.post('/favorites/', { book_id: bookId });

  const f = response.data;
  return {
    id: f.id ?? f.favorite_id ?? String(f.book_id ?? ''),
    bookId: f.book_id ?? f.bookId ?? bookId,
    userId: f.user_id ?? f.userId ?? '',
  };
}

export async function apiRemoveFavorite(
  bookId: string
): Promise<void> {
  await apiClient.delete(`/favorites/${bookId}`);
}

// =========================
// RESERVATIONS
// =========================

export async function apiGetReservations(): Promise<
  Reservation[]
> {
  const response = await apiClient.get(
    '/event-reservations/'
  );

  return response.data.map((reservation: any) => ({
    id: reservation.id ?? String(reservation.reservation_id ?? reservation.event_id ?? ''),
    eventId: reservation.event_id ?? reservation.eventId ?? '',
    userId: reservation.user_id ?? reservation.userId ?? '',
    date: reservation.registered_at ?? reservation.date ?? reservation.reservation_date ?? reservation.created_at ?? new Date().toISOString(),
  }));
}

export async function apiCreateReservation(
  eventId: string,
  userId: string
): Promise<Reservation> {
  const response = await apiClient.post(
    '/event-reservations/',
    {
      user_id: userId,
      event_id: eventId,
      registered_at: new Date().toISOString(),
    }
  );

  const reservation = response.data;
  return {
    id: reservation.id ?? String(reservation.reservation_id ?? reservation.event_id ?? ''),
    eventId: reservation.event_id ?? reservation.eventId ?? '',
    userId: reservation.user_id ?? reservation.userId ?? '',
    date: reservation.registered_at ?? reservation.date ?? reservation.reservation_date ?? reservation.created_at ?? new Date().toISOString(),
  };
}

export async function apiGetReservation(
  id: string
): Promise<Reservation> {
  const response = await apiClient.get(
    `/event-reservations/${id}`
  );

  const reservation = response.data;
  return {
    id: reservation.id ?? String(reservation.reservation_id ?? reservation.event_id ?? ''),
    eventId: reservation.event_id ?? reservation.eventId ?? '',
    userId: reservation.user_id ?? reservation.userId ?? '',
    date: reservation.registered_at ?? reservation.date ?? reservation.reservation_date ?? reservation.created_at ?? new Date().toISOString(),
  };
}

export async function apiUpdateReservation(
  id: string,
  eventId: string,
  userId: string
): Promise<Reservation> {
  const response = await apiClient.put(
    `/event-reservations/${id}`,
    {
      user_id: userId,
      event_id: eventId,
      registered_at: new Date().toISOString(),
    }
  );

  const reservation = response.data;
  return {
    id: reservation.id ?? String(reservation.reservation_id ?? reservation.event_id ?? ''),
    eventId: reservation.event_id ?? reservation.eventId ?? '',
    userId: reservation.user_id ?? reservation.userId ?? '',
    date: reservation.registered_at ?? reservation.date ?? reservation.reservation_date ?? reservation.created_at ?? new Date().toISOString(),
  };
}

export async function apiCancelReservation(
  id: string
): Promise<void> {
  await apiClient.delete(
    `/event-reservations/${id}`
  );
}