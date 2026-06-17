import { create } from 'zustand';
import { api } from '../lib/axios';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'candidate' | 'recruiter' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  checkAuth: async () => {
    try {
      set({ isLoading: true });
      // API backend support token refresh via /api/auth/refresh
      const res = await api.post('/auth/refresh');
      if (res.data.success) {
        const { user, accessToken } = res.data.data;
        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        set({ user, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (error) {
      delete api.defaults.headers.common['Authorization'];
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
  login: async (data: any) => {
    const res = await api.post('/auth/login', data);
    const { user, accessToken } = res.data.data;
    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
    set({ user, isAuthenticated: true });
  },
  register: async (data: any) => {
    const res = await api.post('/auth/register', data);
    const { user, accessToken } = res.data.data;
    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
    set({ user, isAuthenticated: true });
  },
  logout: async () => {
    try {
      await api.post('/auth/logout');
      delete api.defaults.headers.common['Authorization'];
      set({ user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Logout error', error);
      delete api.defaults.headers.common['Authorization'];
      set({ user: null, isAuthenticated: false });
    }
  }
}));
