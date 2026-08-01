import type { Session } from './types';
import { create } from 'zustand';
import { getItem, removeItem, setItem } from '@/lib/storage';
import { createSelectors } from '@/lib/utils';

export const SESSION_STORAGE_KEY = 'AUTH_SESSION';

const EMPTY_SESSION: Session = {
  user: null,
  accessToken: null,
  refreshToken: null,
  expiresIn: 0,
};

type AuthState = Session & {
  isHydrated: boolean;
  isAuthenticated: boolean;

  setSession: (session: Session) => void;
  setUser: (user: Session['user']) => void;
  updateTokens: (tokens: Pick<Session, 'accessToken' | 'refreshToken' | 'expiresIn'>) => void;
  clearSession: () => void;
  hydrate: () => Promise<void>;
};

export const authStore = createSelectors(
  create<AuthState>((set, get) => ({
    ...EMPTY_SESSION,
    isHydrated: false,
    isAuthenticated: false,

    setSession: (session) => {
      void persist(session);
      set({ ...session, isAuthenticated: Boolean(session.accessToken) });
    },

    setUser: (user) => {
      const { accessToken, refreshToken, expiresIn } = get();
      const next: Session = { user, accessToken, refreshToken, expiresIn };
      void persist(next);
      set({ user });
    },

    updateTokens: (tokens) => {
      const { user } = get();
      const next: Session = { user, ...tokens };
      void persist(next);
      set({ ...tokens, isAuthenticated: Boolean(tokens.accessToken) });
    },

    clearSession: () => {
      void removeItem(SESSION_STORAGE_KEY);
      set({ ...EMPTY_SESSION, isAuthenticated: false });
    },

    hydrate: async () => {
      const session = getItem<Session>(SESSION_STORAGE_KEY);
      set({
        ...(session ?? EMPTY_SESSION),
        isHydrated: true,
        isAuthenticated: Boolean(session?.accessToken),
      });
    },
  })),
);

export function getAccessToken(): string | null {
  return authStore.getState().accessToken;
}

export function getRefreshToken(): string | null {
  return authStore.getState().refreshToken;
}

async function persist(session: Session): Promise<void> {
  try {
    await setItem(SESSION_STORAGE_KEY, session);
  }
  catch (error) {
    // Storage lỗi (hiếm) - không để app crash, nhưng cần log để truy vết.
    console.warn('[auth.store] Failed to persist session', error);
  }
}
