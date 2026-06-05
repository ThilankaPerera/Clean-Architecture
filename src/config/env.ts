import Constants from 'expo-constants';

/**
 * Environment configuration — use EXPO_PUBLIC_* for client-visible values.
 */
export const env = {
  apiBaseUrl:
    process.env.EXPO_PUBLIC_API_BASE_URL ??
    (Constants.expoConfig?.extra?.apiBaseUrl as string | undefined) ??
    'https://jsonplaceholder.typicode.com',
  isDev: __DEV__,
} as const;
