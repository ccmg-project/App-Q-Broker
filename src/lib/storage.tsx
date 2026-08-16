import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export function getItem<T>(key: string): T | null {
  const value = storage.getString(key);
  if (!value)
    return null;
  try {
    return (JSON.parse(value) as T | null) ?? null;
  }
  catch {
    return null;
  }
}

export async function setItem<T>(key: string, value: T) {
  storage.set(key, JSON.stringify(value));
}

export async function removeItem(key: string) {
  // MMKV v4 API is `remove`, not `delete` (`delete` is a C++ reserved keyword).
  // Keep the wrapper aligned with the underlying impl.
  if (storage) {
    (storage as unknown as { remove: (key: string) => boolean }).remove(key);
  }
}
