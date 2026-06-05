import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { PersistStorage, StateStorage } from 'zustand/middleware';

/**
 * AsyncStorage touches `window` on web; static SSR runs in Node — no-op there.
 * `createJSONStorage` only resolves storage once at import time, which can lock
 * the wrong backend for Expo web. This adapter resolves per call so the client
 * always uses AsyncStorage once `window` exists.
 */
const serverSafeStorage: StateStorage = {
  getItem: async () => null,
  setItem: async () => undefined,
  removeItem: async () => undefined,
};

function resolveStateStorage(): StateStorage {
  if (Platform.OS === 'web' && typeof window === 'undefined') {
    return serverSafeStorage;
  }
  return AsyncStorage;
}

export const zustandPersistStorage: PersistStorage<unknown> = {
  getItem: async (name) => {
    const storage = resolveStateStorage();
    const str = await Promise.resolve(storage.getItem(name));
    if (str == null) return null;
    return JSON.parse(String(str)) as { state: unknown; version?: number };
  },
  setItem: async (name, value) => {
    const storage = resolveStateStorage();
    await Promise.resolve(storage.setItem(name, JSON.stringify(value)));
  },
  removeItem: async (name) => {
    const storage = resolveStateStorage();
    await Promise.resolve(storage.removeItem(name));
  },
};
