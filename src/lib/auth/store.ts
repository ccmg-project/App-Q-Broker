import type { Session } from './types';
import { create } from 'zustand';
import { getItem, removeItem, setItem } from '@/lib/storage';
import { createSelectors } from '@/lib/utils';
import { authLog } from './logger';

export const SESSION_STORAGE_KEY = 'AUTH_SESSION';

const SCOPE = 'store';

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

function snapshotFields(session: Partial<Session>) {
  return {
    hasUser: Boolean(session.user),
    accessToken: authLog.maskToken(session.accessToken ?? null),
    expiresIn: session.expiresIn ?? 0,
  };
}

export const authStore = createSelectors(
  create<AuthState>((set, get) => ({
    ...EMPTY_SESSION,
    isHydrated: false,
    isAuthenticated: false,

    setSession: (session) => {
      authLog.debug(SCOPE, 'setSession', snapshotFields(session));
      void persist(session);
      set({ ...session, isAuthenticated: Boolean(session.accessToken) });
    },

    setUser: (user) => {
      const { accessToken, refreshToken, expiresIn } = get();
      const next: Session = { user, accessToken, refreshToken, expiresIn };
      authLog.debug(SCOPE, 'setUser', { hasUser: Boolean(user) });
      void persist(next);
      set({ user });
    },

    updateTokens: (tokens) => {
      const { user } = get();
      const next: Session = { user, ...tokens };
      authLog.debug(SCOPE, 'updateTokens', snapshotFields(tokens));
      void persist(next);
      set({ ...tokens, isAuthenticated: Boolean(tokens.accessToken) });
    },

    clearSession: () => {
      authLog.debug(SCOPE, 'clearSession');
      void removeItem(SESSION_STORAGE_KEY);
      set({ ...EMPTY_SESSION, isAuthenticated: false });
    },

    hydrate: async () => {
      try {
        const session = getItem<Session>(SESSION_STORAGE_KEY);
        authLog.debug(SCOPE, 'hydrate', {
          fromStorage: Boolean(session),
          hasUser: Boolean(session?.user),
          accessToken: authLog.maskToken(session?.accessToken ?? null),
        });
        set({
          ...(session ?? EMPTY_SESSION),
          isHydrated: true,
          isAuthenticated: Boolean(session?.accessToken),
        });
      }
      catch (error) {
        authLog.error(SCOPE, 'hydrate failed', { name: error instanceof Error ? error.name : 'unknown' });
        set({ ...EMPTY_SESSION, isHydrated: true, isAuthenticated: false });
      }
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
    authLog.error(SCOPE, 'persist failed', {
      name: error instanceof Error ? error.name : 'unknown',
      message: error instanceof Error ? error.message : undefined,
    });
  }
}
