import type { User } from '@/types';
import { apiRequest, clearAccessToken, setAccessToken } from './api-client';

interface LoginResponse {
  accessToken: string;
  user: User;
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const data = await apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    setAccessToken(data.accessToken);
    return data;
  },

  me(): Promise<User> {
    return apiRequest<User>('/auth/me', { auth: true });
  },

  logout(): void {
    clearAccessToken();
  },
};
