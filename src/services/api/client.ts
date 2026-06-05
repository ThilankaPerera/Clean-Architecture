/* eslint-disable import/no-named-as-default-member */
import axios from 'axios';

import { env } from '@/config';

import { attachInterceptors } from './interceptors';

export const api = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

attachInterceptors(api);
