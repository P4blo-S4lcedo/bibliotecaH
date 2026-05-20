import { getToken } from './token';

const BASE_URL = 'http://127.0.0.1:8000';

async function authHeaders() {
  const token = await getToken();

  console.log("TOKEN EN REQUEST:", token);

  return {
    'Content-Type': 'application/json',
    Authorization: token ? `Bearer ${token}` : '',
  };
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/categories/`, {
    headers: await authHeaders(),
  });

  if (!res.ok) throw new Error('Error getting categories');
  return res.json();
}

export async function createCategory(name: string) {
  const res = await fetch(`${BASE_URL}/categories/`, {
    method: 'POST',
    headers: await authHeaders(),
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error('Error creating category');
  return res.json();
}

export async function deleteCategory(id: number) {
  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: await authHeaders(),
  });

  if (!res.ok) throw new Error('Error deleting category');
}

export async function updateCategory(id: number, name: string) {
  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: await authHeaders(),
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error('Error updating category');
  return res.json();
}