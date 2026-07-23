import type { Session } from './types';
import { create } from 'zustand';
import { getItem, removeItem, setItem } from '@/lib/storage';
import { createSelectors } from '@/lib/utils';

const SESSION_KEY = 'AUTH_SESSION';

type AuthState = Session & {
  isHydrated: boolean;
  isAuthenticated: boolean;
  setSession: (session: Session) => void;
  setUser: (user: Session['user']) => void;
  clearSession: () => void;
  hydrate: () => Promise<void>;
};

const initialSession: Session = {
  user: null,
  accessToken: null as never,
  refreshToken: null as never,
  expiresIn: 0,
};

export const authStore = createSelectors(
  create<AuthState>(set => ({
    ...initialSession,
    isHydrated: false,
    isAuthenticated: false,
    setSession: (session) => {
      void setItem(SESSION_KEY, session);
      set({ ...session, isAuthenticated: Boolean(session.accessToken) });
    },
    setUser: (user) => {
      const session = { ...authStore.getState(), user };
      void setItem(SESSION_KEY, { user, accessToken: session.accessToken, refreshToken: session.refreshToken, expiresIn: session.expiresIn });
      set({ user });
    },
    clearSession: () => {
      void removeItem(SESSION_KEY);
      set({ ...initialSession, isAuthenticated: false });
    },
    hydrate: async () => {
      const session = getItem<Session>(SESSION_KEY);
      set({
        ...(session ?? initialSession),
        isHydrated: true,
        isAuthenticated: Boolean(session?.accessToken),
      });
    },
  })),
);

export function getAccessToken(): string | null {
  return authStore.getState().accessToken;
}
