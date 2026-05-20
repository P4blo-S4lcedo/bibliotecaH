import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'token';

export async function saveToken(token: string) {
  await AsyncStorage.setItem(KEY, token);
}

export async function getToken() {
  return await AsyncStorage.getItem(KEY);
}

export async function clearToken() {
  await AsyncStorage.removeItem(KEY);
}