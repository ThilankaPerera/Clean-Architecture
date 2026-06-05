import { api } from '@/services/api/client';

import type { AuthUser, LoginRequest, LoginResponse } from '@/auth/types';

/** Remote user shape from JSONPlaceholder. */
type RemoteUser = {
  id: number;
  name: string;
  email: string;
};

/**
 * Data layer: auth API. Demo uses a public read endpoint + mock token issuance.
 */
export const authApi = {
  async login(body: LoginRequest): Promise<LoginResponse> {
    const { data } = await api.get<RemoteUser>('/users/1');
    const user: AuthUser = {
      id: String(data.id),
      name: data.name,
      email: body.email.trim() || data.email,
    };
    const token = `demo.${user.id}.${Date.now()}`;
    return { token, user };
  },
};
